module.exports = (sequelize, DataTypes) => {
  return sequelize.define('TourSchedule', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    tour_id: { type: DataTypes.INTEGER, allowNull: false },
    departure_date: { type: DataTypes.DATEONLY, allowNull: false },
    return_date: { type: DataTypes.DATEONLY },
    available_slots: { type: DataTypes.INTEGER, defaultValue: 20 },
    booked_slots: { type: DataTypes.INTEGER, defaultValue: 0 },
    price_adult: { type: DataTypes.DECIMAL(15, 0) },
    price_child: { type: DataTypes.DECIMAL(15, 0) },
    status: { type: DataTypes.ENUM('available', 'full', 'cancelled'), defaultValue: 'available' },
    note: { type: DataTypes.TEXT }
  }, { tableName: 'tour_schedules', timestamps: true, underscored: true });
};
