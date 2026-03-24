module.exports = (sequelize, DataTypes) => {
  return sequelize.define('Category', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    name: { type: DataTypes.STRING(100), allowNull: false },
    slug: { type: DataTypes.STRING(120), unique: true },
    icon: { type: DataTypes.STRING(100) },
    description: { type: DataTypes.TEXT }
  }, { tableName: 'categories', timestamps: true, underscored: true });
};
