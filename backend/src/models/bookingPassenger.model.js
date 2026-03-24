module.exports = (sequelize, DataTypes) => {
  return sequelize.define('BookingPassenger', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    booking_id: { type: DataTypes.INTEGER, allowNull: false },
    full_name: { type: DataTypes.STRING(100), allowNull: false },
    dob: { type: DataTypes.DATEONLY },
    gender: { type: DataTypes.ENUM('male', 'female', 'other') },
    passport_id: { type: DataTypes.STRING(50) },
    type: { type: DataTypes.ENUM('adult', 'child'), defaultValue: 'adult' }
  }, { tableName: 'booking_passengers', timestamps: true, underscored: true });
};
