module.exports = (sequelize, DataTypes) => {
  return sequelize.define('Promotion', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    code: { type: DataTypes.STRING(30), unique: true, allowNull: false },
    name: { type: DataTypes.STRING(150) },
    description: { type: DataTypes.TEXT },
    type: { type: DataTypes.ENUM('percent', 'fixed'), defaultValue: 'percent' },
    value: { type: DataTypes.DECIMAL(10, 0), allowNull: false },
    min_order_amount: { type: DataTypes.DECIMAL(15, 0), defaultValue: 0 },
    max_discount: { type: DataTypes.DECIMAL(15, 0) },
    usage_limit: { type: DataTypes.INTEGER },
    used_count: { type: DataTypes.INTEGER, defaultValue: 0 },
    start_date: { type: DataTypes.DATEONLY },
    end_date: { type: DataTypes.DATEONLY },
    is_active: { type: DataTypes.BOOLEAN, defaultValue: true }
  }, { tableName: 'promotions', timestamps: true, underscored: true });
};
