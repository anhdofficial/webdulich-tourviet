module.exports = (sequelize, DataTypes) => {
  return sequelize.define('TourImage', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    tour_id: { type: DataTypes.INTEGER, allowNull: false },
    url: { type: DataTypes.STRING(255), allowNull: false },
    alt: { type: DataTypes.STRING(200) },
    is_primary: { type: DataTypes.BOOLEAN, defaultValue: false },
    sort_order: { type: DataTypes.INTEGER, defaultValue: 0 }
  }, { tableName: 'tour_images', timestamps: true, underscored: true });
};
