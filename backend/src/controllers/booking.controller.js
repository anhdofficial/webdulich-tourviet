const { Op } = require('sequelize');
const { Booking, BookingPassenger, Tour, TourSchedule, Promotion, Payment, User, Review } = require('../models');

const generateCode = () => 'TL' + Date.now().toString().slice(-8).toUpperCase();

exports.create = async (req, res) => {
  try {
    const { tour_id, schedule_id, num_adult, num_child, passengers, contact_name, contact_email, contact_phone, special_request, promo_code } = req.body;

    const schedule = await TourSchedule.findOne({ where: { id: schedule_id, tour_id, status: 'available' } });
    if (!schedule) return res.status(400).json({ success: false, message: 'Lịch khởi hành không hợp lệ hoặc đã hết chỗ' });

    const totalPeople = (num_adult || 1) + (num_child || 0);
    const remaining = schedule.available_slots - schedule.booked_slots;
    if (totalPeople > remaining) return res.status(400).json({ success: false, message: `Chỉ còn ${remaining} chỗ trống` });

    const adultPrice = schedule.price_adult || 0;
    const childPrice = schedule.price_child || 0;
    let subtotal = num_adult * adultPrice + (num_child || 0) * childPrice;
    let discount_amount = 0;
    let promotion_id = null;

    if (promo_code) {
      const promo = await Promotion.findOne({ where: { code: promo_code, is_active: true } });
      if (promo) {
        const now = new Date();
        const valid = (!promo.start_date || new Date(promo.start_date) <= now) && (!promo.end_date || new Date(promo.end_date) >= now);
        const withinLimit = !promo.usage_limit || promo.used_count < promo.usage_limit;
        if (valid && withinLimit && subtotal >= promo.min_order_amount) {
          discount_amount = promo.type === 'percent' ? subtotal * promo.value / 100 : promo.value;
          if (promo.max_discount) discount_amount = Math.min(discount_amount, promo.max_discount);
          promotion_id = promo.id;
        }
      }
    }

    const total_amount = Math.max(0, subtotal - discount_amount);
    const booking = await Booking.create({
      booking_code: generateCode(), user_id: req.user.id, tour_id, schedule_id,
      num_adult: num_adult || 1, num_child: num_child || 0,
      subtotal, discount_amount, total_amount, promotion_id,
      contact_name, contact_email, contact_phone, special_request
    });

    if (passengers?.length) {
      await BookingPassenger.bulkCreate(passengers.map(p => ({ ...p, booking_id: booking.id })));
    }

    await schedule.increment('booked_slots', { by: totalPeople });
    if (schedule.booked_slots + totalPeople >= schedule.available_slots) await schedule.update({ status: 'full' });
    if (promotion_id) await Promotion.increment('used_count', { where: { id: promotion_id } });

    const result = await Booking.findByPk(booking.id, {
      include: [{ model: TourSchedule, as: 'schedule' }, { model: Tour, as: 'tour', attributes: ['id', 'name', 'cover_image'] }, { model: BookingPassenger, as: 'passengers' }]
    });

    res.status(201).json({ success: true, message: 'Đặt vé thành công', data: result });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.getMyBookings = async (req, res) => {
  try {
    const { page = 1, limit = 10, status } = req.query;
    const where = { user_id: req.user.id };
    if (status) where.status = status;

    const { count, rows } = await Booking.findAndCountAll({
      where, limit: parseInt(limit), offset: (page - 1) * limit,
      include: [
        { model: Tour, as: 'tour', attributes: ['id', 'name', 'cover_image', 'destination'] },
        { model: TourSchedule, as: 'schedule', attributes: ['departure_date', 'return_date'] },
        { model: Payment, as: 'payment' }
      ],
      order: [['createdAt', 'DESC']]
    });
    res.json({ success: true, data: { bookings: rows, total: count, page: parseInt(page), total_pages: Math.ceil(count / limit) } });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.getOne = async (req, res) => {
  try {
    const where = { id: req.params.id };
    if (req.user.role !== 'admin') where.user_id = req.user.id;

    const booking = await Booking.findOne({
      where,
      include: [
        { model: Tour, as: 'tour' },
        { model: TourSchedule, as: 'schedule' },
        { model: BookingPassenger, as: 'passengers' },
        { model: Payment, as: 'payment' },
        { model: Promotion, as: 'promotion' },
        { model: Review, as: 'review' },
        { model: User, as: 'user', attributes: ['id', 'name', 'email', 'phone'] }
      ]
    });
    if (!booking) return res.status(404).json({ success: false, message: 'Không tìm thấy đơn đặt' });
    res.json({ success: true, data: booking });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.cancel = async (req, res) => {
  try {
    const booking = await Booking.findOne({ where: { id: req.params.id, user_id: req.user.id } });
    if (!booking) return res.status(404).json({ success: false, message: 'Không tìm thấy đơn đặt' });
    if (['cancelled', 'completed'].includes(booking.status)) return res.status(400).json({ success: false, message: 'Không thể hủy đơn này' });

    await booking.update({ status: 'cancelled', cancelled_at: new Date(), cancel_reason: req.body.reason });
    const schedule = await TourSchedule.findByPk(booking.schedule_id);
    if (schedule) {
      await schedule.decrement('booked_slots', { by: booking.num_adult + booking.num_child });
      if (schedule.status === 'full') await schedule.update({ status: 'available' });
    }
    res.json({ success: true, message: 'Hủy đơn thành công' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.getAllAdmin = async (req, res) => {
  try {
    const { page = 1, limit = 20, status, search } = req.query;
    const where = {};
    if (status) where.status = status;
    if (search) where[Op.or] = [{ booking_code: { [Op.like]: `%${search}%` } }, { contact_name: { [Op.like]: `%${search}%` } }, { contact_phone: { [Op.like]: `%${search}%` } }];

    const { count, rows } = await Booking.findAndCountAll({
      where, limit: parseInt(limit), offset: (page - 1) * limit,
      include: [
        { model: User, as: 'user', attributes: ['id', 'name', 'email'] },
        { model: Tour, as: 'tour', attributes: ['id', 'name'] },
        { model: TourSchedule, as: 'schedule', attributes: ['departure_date'] },
        { model: Payment, as: 'payment', attributes: ['status', 'method'] }
      ],
      order: [['createdAt', 'DESC']], distinct: true
    });
    res.json({ success: true, data: { bookings: rows, total: count, page: parseInt(page), total_pages: Math.ceil(count / limit) } });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.updateStatus = async (req, res) => {
  try {
    const booking = await Booking.findByPk(req.params.id);
    if (!booking) return res.status(404).json({ success: false, message: 'Không tìm thấy đơn' });
    await booking.update({ status: req.body.status });
    res.json({ success: true, message: 'Cập nhật trạng thái thành công', data: booking });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
