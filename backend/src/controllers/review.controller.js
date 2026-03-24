const { Review, User, Tour } = require('../models');

exports.create = async (req, res) => {
  try {
    const { tour_id, rating, title, content, booking_id } = req.body;
    
    if (booking_id) {
      const existing = await Review.findOne({ where: { booking_id, user_id: req.user.id } });
      if (existing) return res.status(400).json({ success: false, message: 'Bạn đã đánh giá chuyến đi này rồi!' });
    }

    const review = await Review.create({ tour_id, user_id: req.user.id, booking_id, rating, title, content });
    // Update tour avg_rating
    const allReviews = await Review.findAll({ where: { tour_id, is_approved: true } });
    const avg = allReviews.reduce((sum, r) => sum + r.rating, 0) / allReviews.length;
    await Tour.update({ avg_rating: avg.toFixed(2), total_reviews: allReviews.length }, { where: { id: tour_id } });
    res.status(201).json({ success: true, data: review });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.getByTour = async (req, res) => {
  try {
    const reviews = await Review.findAll({
      where: { tour_id: req.params.tourId, is_approved: true },
      include: [{ model: User, as: 'user', attributes: ['id', 'name', 'avatar'] }],
      order: [['createdAt', 'DESC']]
    });
    res.json({ success: true, data: reviews });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.getAllAdmin = async (req, res) => {
  try {
    const reviews = await Review.findAll({
      include: [
        { model: User, as: 'user', attributes: ['id', 'name'] },
        { model: Tour, attributes: ['id', 'name'] }
      ],
      order: [['createdAt', 'DESC']]
    });
    res.json({ success: true, data: reviews });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.toggleApprove = async (req, res) => {
  try {
    const review = await Review.findByPk(req.params.id);
    if (!review) return res.status(404).json({ success: false, message: 'Không tìm thấy đánh giá' });
    await review.update({ is_approved: !review.is_approved });
    res.json({ success: true, data: review });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.remove = async (req, res) => {
  try {
    await Review.destroy({ where: { id: req.params.id } });
    res.json({ success: true, message: 'Đã xóa đánh giá' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
