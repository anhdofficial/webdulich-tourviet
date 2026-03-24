const { Op } = require('sequelize');
const { Promotion } = require('../models');

exports.getAll = async (req, res) => {
  try {
    const where = { is_active: true };
    const promos = await Promotion.findAll({ where, order: [['createdAt', 'DESC']] });
    res.json({ success: true, data: promos });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.getAllAdmin = async (req, res) => {
  try {
    const promos = await Promotion.findAll({ order: [['createdAt', 'DESC']] });
    res.json({ success: true, data: promos });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.verify = async (req, res) => {
  try {
    const { code, amount } = req.body;
    const promo = await Promotion.findOne({ where: { code, is_active: true } });
    if (!promo) return res.status(404).json({ success: false, message: 'Mã không hợp lệ' });

    const now = new Date();
    if (promo.start_date && new Date(promo.start_date) > now) return res.status(400).json({ success: false, message: 'Mã chưa có hiệu lực' });
    if (promo.end_date && new Date(promo.end_date) < now) return res.status(400).json({ success: false, message: 'Mã đã hết hạn' });
    if (promo.usage_limit && promo.used_count >= promo.usage_limit) return res.status(400).json({ success: false, message: 'Mã đã hết lượt sử dụng' });
    if (amount < promo.min_order_amount) return res.status(400).json({ success: false, message: `Đơn hàng tối thiểu ${promo.min_order_amount.toLocaleString('vi-VN')}đ` });

    let discount = promo.type === 'percent' ? amount * promo.value / 100 : Number(promo.value);
    if (promo.max_discount) discount = Math.min(discount, Number(promo.max_discount));

    res.json({ success: true, data: { promo, discount } });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.create = async (req, res) => {
  try {
    const promo = await Promotion.create(req.body);
    res.status(201).json({ success: true, data: promo });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.update = async (req, res) => {
  try {
    const promo = await Promotion.findByPk(req.params.id);
    if (!promo) return res.status(404).json({ success: false, message: 'Không tìm thấy khuyến mãi' });
    await promo.update(req.body);
    res.json({ success: true, data: promo });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.remove = async (req, res) => {
  try {
    await Promotion.destroy({ where: { id: req.params.id } });
    res.json({ success: true, message: 'Đã xóa khuyến mãi' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
