const { Op } = require('sequelize');
const { User } = require('../models');

exports.getAll = async (req, res) => {
  try {
    const { page = 1, limit = 20, search, role } = req.query;
    const where = {};
    if (search) where[Op.or] = [{ name: { [Op.like]: `%${search}%` } }, { email: { [Op.like]: `%${search}%` } }];
    if (role) where.role = role;

    const { count, rows } = await User.findAndCountAll({
      where, limit: parseInt(limit), offset: (page - 1) * limit,
      attributes: { exclude: ['password'] },
      order: [['createdAt', 'DESC']]
    });
    res.json({ success: true, data: { users: rows, total: count, page: parseInt(page), total_pages: Math.ceil(count / limit) } });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.toggleActive = async (req, res) => {
  try {
    const user = await User.findByPk(req.params.id);
    if (!user) return res.status(404).json({ success: false, message: 'Không tìm thấy người dùng' });
    await user.update({ is_active: !user.is_active });
    res.json({ success: true, message: `Tài khoản đã ${user.is_active ? 'kích hoạt' : 'vô hiệu hóa'}`, data: { is_active: user.is_active } });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
