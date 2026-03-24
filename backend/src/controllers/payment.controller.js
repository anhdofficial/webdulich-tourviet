const { Payment, Booking } = require('../models');

exports.processPayment = async (req, res) => {
  try {
    const { booking_id, method, amount } = req.body;
    const booking = await Booking.findOne({ where: { id: booking_id, user_id: req.user.id } });
    if (!booking) return res.status(404).json({ success: false, message: 'Không tìm thấy đơn đặt' });
    if (booking.status === 'paid') return res.status(400).json({ success: false, message: 'Đơn đã được thanh toán' });

    const txId = 'TXN' + Date.now();
    const payment = await Payment.create({
      booking_id, amount: amount || booking.total_amount, method,
      status: 'success', transaction_id: txId, paid_at: new Date()
    });

    await booking.update({ status: 'paid' });
    res.json({ success: true, message: 'Thanh toán thành công', data: { payment, transaction_id: txId } });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.getAll = async (req, res) => {
  try {
    const { page = 1, limit = 20 } = req.query;
    const { count, rows } = await Payment.findAndCountAll({
      limit: parseInt(limit), offset: (page - 1) * limit,
      include: [{ model: Booking, as: 'booking', attributes: ['booking_code', 'contact_name', 'status'] }],
      order: [['createdAt', 'DESC']]
    });
    res.json({ success: true, data: { payments: rows, total: count } });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
