const { Op } = require('sequelize');
const { Tour, Category, TourImage, TourSchedule, Review, User } = require('../models');

const slugify = (str) => str.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/[^a-z0-9\s-]/g, '').replace(/\s+/g, '-').replace(/-+/g, '-').trim();

exports.getAll = async (req, res) => {
  try {
    const { page = 1, limit = 12, search, category_id, min_price, max_price, destination, duration, sort = 'createdAt', order = 'DESC', featured } = req.query;
    const offset = (page - 1) * limit;
    const where = { status: 'active' };

    if (search) where.name = { [Op.like]: `%${search}%` };
    if (category_id) where.category_id = category_id;
    if (destination) where.destination = { [Op.like]: `%${destination}%` };
    if (min_price || max_price) where.price_adult = { ...(min_price ? { [Op.gte]: min_price } : {}), ...(max_price ? { [Op.lte]: max_price } : {}) };
    if (duration) where.duration_days = { [Op.lte]: duration };
    if (featured === 'true') where.is_featured = true;

    const { count, rows } = await Tour.findAndCountAll({
      where, limit: parseInt(limit), offset: parseInt(offset),
      include: [
        { model: Category, as: 'category', attributes: ['id', 'name', 'icon'] },
        { model: TourImage, as: 'images', where: { is_primary: true }, required: false, limit: 1 }
      ],
      order: [[sort, order]],
      distinct: true
    });

    res.json({ success: true, data: { tours: rows, total: count, page: parseInt(page), total_pages: Math.ceil(count / limit) } });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.getOne = async (req, res) => {
  try {
    const tour = await Tour.findOne({
      where: { [Op.or]: [{ id: req.params.id }, { slug: req.params.id }], status: 'active' },
      include: [
        { model: Category, as: 'category' },
        { model: TourImage, as: 'images', order: [['sort_order', 'ASC']] },
        { model: TourSchedule, as: 'schedules', where: { departure_date: { [Op.gte]: new Date() }, status: 'available' }, required: false, order: [['departure_date', 'ASC']] },
        { model: Review, as: 'reviews', where: { is_approved: true }, required: false, limit: 10, order: [['createdAt', 'DESC']], include: [{ model: User, as: 'user', attributes: ['id', 'name', 'avatar'] }] }
      ]
    });
    if (!tour) return res.status(404).json({ success: false, message: 'Tour không tồn tại' });
    res.json({ success: true, data: tour });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.create = async (req, res) => {
  try {
    const data = req.body;
    if (!data.slug) data.slug = slugify(data.name) + '-' + Date.now();
    if (req.file) data.cover_image = `/uploads/${req.file.filename}`;
    const tour = await Tour.create(data);
    res.status(201).json({ success: true, message: 'Tạo tour thành công', data: tour });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.update = async (req, res) => {
  try {
    const tour = await Tour.findByPk(req.params.id);
    if (!tour) return res.status(404).json({ success: false, message: 'Tour không tồn tại' });
    if (req.file) req.body.cover_image = `/uploads/${req.file.filename}`;
    await tour.update(req.body);
    res.json({ success: true, message: 'Cập nhật thành công', data: tour });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.remove = async (req, res) => {
  try {
    const tour = await Tour.findByPk(req.params.id);
    if (!tour) return res.status(404).json({ success: false, message: 'Tour không tồn tại' });
    await tour.update({ status: 'inactive' });
    res.json({ success: true, message: 'Đã xóa tour' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.addImages = async (req, res) => {
  try {
    if (!req.files?.length) return res.status(400).json({ success: false, message: 'Không có file' });
    const images = req.files.map((f, i) => ({ tour_id: req.params.id, url: `/uploads/${f.filename}`, sort_order: i }));
    await TourImage.bulkCreate(images);
    res.json({ success: true, message: 'Đã thêm ảnh', data: images });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.getAllAdmin = async (req, res) => {
  try {
    const { page = 1, limit = 20, search, status } = req.query;
    const where = {};
    if (search) where.name = { [Op.like]: `%${search}%` };
    if (status) where.status = status;

    const { count, rows } = await Tour.findAndCountAll({
      where, limit: parseInt(limit), offset: (page - 1) * limit,
      include: [{ model: Category, as: 'category', attributes: ['id', 'name'] }],
      order: [['createdAt', 'DESC']], distinct: true
    });
    res.json({ success: true, data: { tours: rows, total: count, page: parseInt(page), total_pages: Math.ceil(count / limit) } });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
