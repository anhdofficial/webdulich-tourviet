module.exports = (sequelize, DataTypes) => {
  return sequelize.define('Tour', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    category_id: { type: DataTypes.INTEGER, allowNull: false },
    name: { type: DataTypes.STRING(255), allowNull: false },
    slug: { type: DataTypes.STRING(280), unique: true },
    description: { type: DataTypes.TEXT },
    highlights: { type: DataTypes.TEXT },
    includes: { type: DataTypes.TEXT },
    excludes: { type: DataTypes.TEXT },
    itinerary: { type: DataTypes.TEXT },
    destination: { type: DataTypes.STRING(200) },
    departure_city: { type: DataTypes.STRING(100) },
    duration_days: { type: DataTypes.INTEGER, defaultValue: 1 },
    duration_nights: { type: DataTypes.INTEGER, defaultValue: 0 },
    max_people: { type: DataTypes.INTEGER, defaultValue: 20 },
    price_adult: { type: DataTypes.DECIMAL(15, 0), allowNull: false },
    price_child: { type: DataTypes.DECIMAL(15, 0), defaultValue: 0 },
    cover_image: { type: DataTypes.STRING(255) },
    status: { type: DataTypes.ENUM('active', 'inactive', 'draft'), defaultValue: 'active' },
    is_featured: { type: DataTypes.BOOLEAN, defaultValue: false },
    avg_rating: { type: DataTypes.DECIMAL(3, 2), defaultValue: 0 },
    total_reviews: { type: DataTypes.INTEGER, defaultValue: 0 },
    total_bookings: { type: DataTypes.INTEGER, defaultValue: 0 },
    transport: { type: DataTypes.STRING(100) }
  }, { tableName: 'tours', timestamps: true, underscored: true });
};
