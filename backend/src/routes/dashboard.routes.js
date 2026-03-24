const router = require('express').Router();
const ctrl = require('../controllers/dashboard.controller');
const { authenticate, isAdmin } = require('../middleware/auth.middleware');

router.get('/stats', authenticate, isAdmin, ctrl.getStats);
router.get('/revenue', authenticate, isAdmin, ctrl.getRevenue);
router.get('/top-tours', authenticate, isAdmin, ctrl.getTopTours);
router.get('/recent-bookings', authenticate, isAdmin, ctrl.getRecentBookings);

module.exports = router;
