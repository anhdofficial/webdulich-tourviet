module.exports = (sequelize, DataTypes) => {
  return sequelize.define('Payment', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    booking_id: { type: DataTypes.INTEGER, allowNull: false },
    amount: { type: DataTypes.DECIMAL(15, 0), allowNull: false },
    method: { type: DataTypes.ENUM('bank_transfer', 'cash', 'credit_card', 'e_wallet'), defaultValue: 'bank_transfer' },
    status: { type: DataTypes.ENUM('pending', 'success', 'failed', 'refunded'), defaultValue: 'pending' },
    transaction_id: { type: DataTypes.STRING(100) },
    paid_at: { type: DataTypes.DATE },
    note: { type: DataTypes.TEXT }
  }, { tableName: 'payments', timestamps: true, underscored: true });
};
