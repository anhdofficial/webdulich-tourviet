module.exports = (sequelize, DataTypes) => {
  return sequelize.define('Review', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    tour_id: { type: DataTypes.INTEGER, allowNull: false },
    user_id: { type: DataTypes.INTEGER, allowNull: false },
    booking_id: { type: DataTypes.INTEGER },
    rating: { type: DataTypes.TINYINT, allowNull: false },
    title: { type: DataTypes.STRING(200) },
    content: { type: DataTypes.TEXT },
    is_approved: { type: DataTypes.BOOLEAN, defaultValue: true }
  }, { tableName: 'reviews', timestamps: true, underscored: true });
};
