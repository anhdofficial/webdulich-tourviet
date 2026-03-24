module.exports = (sequelize, DataTypes) => {
  const User = sequelize.define('User', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    name: { type: DataTypes.STRING(100), allowNull: false },
    email: { type: DataTypes.STRING(150), allowNull: false, unique: true },
    password: { type: DataTypes.STRING(255), allowNull: false },
    phone: { type: DataTypes.STRING(20) },
    avatar: { type: DataTypes.STRING(255) },
    role: { type: DataTypes.ENUM('user', 'admin'), defaultValue: 'user' },
    is_active: { type: DataTypes.BOOLEAN, defaultValue: true },
    address: { type: DataTypes.TEXT }
  }, {
    tableName: 'users',
    timestamps: true,
    underscored: true
  });
  return User;
};
