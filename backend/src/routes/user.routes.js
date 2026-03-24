const router = require('express').Router();
const ctrl = require('../controllers/user.controller');
const { authenticate, isAdmin } = require('../middleware/auth.middleware');

router.get('/', authenticate, isAdmin, ctrl.getAll);
router.put('/:id/toggle-active', authenticate, isAdmin, ctrl.toggleActive);

module.exports = router;
