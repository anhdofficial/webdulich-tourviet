const router = require('express').Router();
const ctrl = require('../controllers/review.controller');
const { authenticate, isAdmin } = require('../middleware/auth.middleware');

router.get('/tour/:tourId', ctrl.getByTour);
router.post('/', authenticate, ctrl.create);
router.get('/admin/list', authenticate, isAdmin, ctrl.getAllAdmin);
router.put('/:id/toggle', authenticate, isAdmin, ctrl.toggleApprove);
router.delete('/:id', authenticate, isAdmin, ctrl.remove);

module.exports = router;
