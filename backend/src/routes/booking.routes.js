const router = require('express').Router();
const ctrl = require('../controllers/booking.controller');
const { authenticate, isAdmin } = require('../middleware/auth.middleware');

router.post('/', authenticate, ctrl.create);
router.get('/my', authenticate, ctrl.getMyBookings);
router.get('/admin/list', authenticate, isAdmin, ctrl.getAllAdmin);
router.get('/:id', authenticate, ctrl.getOne);
router.put('/:id/cancel', authenticate, ctrl.cancel);
router.put('/:id/status', authenticate, isAdmin, ctrl.updateStatus);

module.exports = router;
