'use strict';
const { Sequelize } = require('sequelize');
const config = require('../config/database')[process.env.NODE_ENV || 'development'];

const sequelize = new Sequelize(config.database, config.username, config.password, {
  host: config.host,
  port: config.port,
  dialect: config.dialect,
  logging: config.logging,
  pool: config.pool
});

const db = {};
db.Sequelize = Sequelize;
db.sequelize = sequelize;

// Import models
db.User = require('./user.model')(sequelize, Sequelize);
db.Category = require('./category.model')(sequelize, Sequelize);
db.Tour = require('./tour.model')(sequelize, Sequelize);
db.TourImage = require('./tourImage.model')(sequelize, Sequelize);
db.TourSchedule = require('./tourSchedule.model')(sequelize, Sequelize);
db.Booking = require('./booking.model')(sequelize, Sequelize);
db.BookingPassenger = require('./bookingPassenger.model')(sequelize, Sequelize);
db.Payment = require('./payment.model')(sequelize, Sequelize);
db.Promotion = require('./promotion.model')(sequelize, Sequelize);
db.Review = require('./review.model')(sequelize, Sequelize);

// ===== Associations =====
// Category <-> Tour
db.Category.hasMany(db.Tour, { foreignKey: 'category_id', as: 'tours' });
db.Tour.belongsTo(db.Category, { foreignKey: 'category_id', as: 'category' });

// Tour <-> TourImage
db.Tour.hasMany(db.TourImage, { foreignKey: 'tour_id', as: 'images', onDelete: 'CASCADE' });
db.TourImage.belongsTo(db.Tour, { foreignKey: 'tour_id' });

// Tour <-> TourSchedule
db.Tour.hasMany(db.TourSchedule, { foreignKey: 'tour_id', as: 'schedules', onDelete: 'CASCADE' });
db.TourSchedule.belongsTo(db.Tour, { foreignKey: 'tour_id', as: 'tour' });

// User <-> Booking
db.User.hasMany(db.Booking, { foreignKey: 'user_id', as: 'bookings' });
db.Booking.belongsTo(db.User, { foreignKey: 'user_id', as: 'user' });

// TourSchedule <-> Booking
db.TourSchedule.hasMany(db.Booking, { foreignKey: 'schedule_id', as: 'bookings' });
db.Booking.belongsTo(db.TourSchedule, { foreignKey: 'schedule_id', as: 'schedule' });

// Tour through schedule
db.Tour.hasMany(db.Booking, { foreignKey: 'tour_id', as: 'bookings' });
db.Booking.belongsTo(db.Tour, { foreignKey: 'tour_id', as: 'tour' });

// Booking <-> BookingPassenger
db.Booking.hasMany(db.BookingPassenger, { foreignKey: 'booking_id', as: 'passengers', onDelete: 'CASCADE' });
db.BookingPassenger.belongsTo(db.Booking, { foreignKey: 'booking_id' });

// Booking <-> Payment
db.Booking.hasOne(db.Payment, { foreignKey: 'booking_id', as: 'payment', onDelete: 'CASCADE' });
db.Payment.belongsTo(db.Booking, { foreignKey: 'booking_id' });

// Promotion <-> Booking
db.Promotion.hasMany(db.Booking, { foreignKey: 'promotion_id', as: 'bookings' });
db.Booking.belongsTo(db.Promotion, { foreignKey: 'promotion_id', as: 'promotion' });

// Booking <-> Review
db.Booking.hasOne(db.Review, { foreignKey: 'booking_id', as: 'review' });
db.Review.belongsTo(db.Booking, { foreignKey: 'booking_id' });

// User <-> Review
db.User.hasMany(db.Review, { foreignKey: 'user_id', as: 'reviews' });
db.Review.belongsTo(db.User, { foreignKey: 'user_id', as: 'user' });

// Tour <-> Review
db.Tour.hasMany(db.Review, { foreignKey: 'tour_id', as: 'reviews', onDelete: 'CASCADE' });
db.Review.belongsTo(db.Tour, { foreignKey: 'tour_id' });

module.exports = db;
