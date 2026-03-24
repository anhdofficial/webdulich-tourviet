const router = require('express').Router();
const ctrl = require('../controllers/payment.controller');
const { authenticate, isAdmin } = require('../middleware/auth.middleware');

router.post('/', authenticate, ctrl.processPayment);
router.get('/', authenticate, isAdmin, ctrl.getAll);

module.exports = router;
