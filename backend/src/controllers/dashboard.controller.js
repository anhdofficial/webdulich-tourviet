const { Op, fn, col, literal } = require('sequelize');
const { Booking, Payment, Tour, User, TourSchedule } = require('../models');

exports.getStats = async (req, res) => {
  try {
    const now = new Date();
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    const startOfLastMonth = new Date(now.getFullYear(), now.getMonth() - 1, 1);
    const endOfLastMonth = new Date(now.getFullYear(), now.getMonth(), 0);

    const [totalBookings, monthBookings, lastMonthBookings, totalRevenue, monthRevenue, totalUsers, totalTours, pendingBookings] = await Promise.all([
      Booking.count({ where: { status: { [Op.ne]: 'cancelled' } } }),
      Booking.count({ where: { createdAt: { [Op.gte]: startOfMonth }, status: { [Op.ne]: 'cancelled' } } }),
      Booking.count({ where: { createdAt: { [Op.between]: [startOfLastMonth, endOfLastMonth] }, status: { [Op.ne]: 'cancelled' } } }),
      Payment.sum('amount', { where: { status: 'success' } }),
      Payment.sum('amount', { where: { status: 'success', paid_at: { [Op.gte]: startOfMonth } } }),
      User.count({ where: { role: 'user' } }),
      Tour.count({ where: { status: 'active' } }),
      Booking.count({ where: { status: 'pending' } })
    ]);

    res.json({
      success: true,
      data: {
        total_bookings: totalBookings || 0,
        month_bookings: monthBookings || 0,
        last_month_bookings: lastMonthBookings || 0,
        total_revenue: totalRevenue || 0,
        month_revenue: monthRevenue || 0,
        total_users: totalUsers || 0,
        total_tours: totalTours || 0,
        pending_bookings: pendingBookings || 0
      }
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.getRevenue = async (req, res) => {
  try {
    const { period = 'month', year = new Date().getFullYear() } = req.query;
    let groupFormat, dateFilter;

    if (period === 'month') {
      groupFormat = '%Y-%m';
      dateFilter = { [Op.between]: [new Date(`${year}-01-01`), new Date(`${year}-12-31`)] };
    } else {
      groupFormat = '%Y-%W';
      const start = new Date(); start.setDate(start.getDate() - 84);
      dateFilter = { [Op.gte]: start };
    }

    const data = await Payment.findAll({
      where: { status: 'success', paid_at: dateFilter },
      attributes: [
        [fn('DATE_FORMAT', col('paid_at'), groupFormat), 'period'],
        [fn('SUM', col('amount')), 'revenue'],
        [fn('COUNT', col('id')), 'count']
      ],
      group: [literal(`DATE_FORMAT(paid_at, '${groupFormat}')`)],
      order: [[literal(`DATE_FORMAT(paid_at, '${groupFormat}')`), 'ASC']],
      raw: true
    });

    res.json({ success: true, data });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.getTopTours = async (req, res) => {
  try {
    const tours = await Tour.findAll({
      where: { status: 'active' },
      attributes: ['id', 'name', 'cover_image', 'destination', 'total_bookings', 'avg_rating', 'price_adult'],
      order: [['total_bookings', 'DESC']],
      limit: 10
    });
    res.json({ success: true, data: tours });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.getRecentBookings = async (req, res) => {
  try {
    const bookings = await Booking.findAll({
      limit: 10,
      order: [['createdAt', 'DESC']],
      include: [
        { model: User, as: 'user', attributes: ['id', 'name', 'email'] },
        { model: Tour, as: 'tour', attributes: ['id', 'name'] }
      ]
    });
    res.json({ success: true, data: bookings });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
