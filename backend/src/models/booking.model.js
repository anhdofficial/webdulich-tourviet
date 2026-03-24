module.exports = (sequelize, DataTypes) => {
  return sequelize.define('Booking', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    booking_code: { type: DataTypes.STRING(20), unique: true },
    user_id: { type: DataTypes.INTEGER, allowNull: false },
    tour_id: { type: DataTypes.INTEGER, allowNull: false },
    schedule_id: { type: DataTypes.INTEGER, allowNull: false },
    promotion_id: { type: DataTypes.INTEGER },
    num_adult: { type: DataTypes.INTEGER, defaultValue: 1 },
    num_child: { type: DataTypes.INTEGER, defaultValue: 0 },
    subtotal: { type: DataTypes.DECIMAL(15, 0), defaultValue: 0 },
    discount_amount: { type: DataTypes.DECIMAL(15, 0), defaultValue: 0 },
    total_amount: { type: DataTypes.DECIMAL(15, 0), allowNull: false },
    status: {
      type: DataTypes.ENUM('pending', 'confirmed', 'paid', 'cancelled', 'completed'),
      defaultValue: 'pending'
    },
    contact_name: { type: DataTypes.STRING(100) },
    contact_email: { type: DataTypes.STRING(150) },
    contact_phone: { type: DataTypes.STRING(20) },
    special_request: { type: DataTypes.TEXT },
    cancelled_at: { type: DataTypes.DATE },
    cancel_reason: { type: DataTypes.TEXT }
  }, { tableName: 'bookings', timestamps: true, underscored: true });
};
