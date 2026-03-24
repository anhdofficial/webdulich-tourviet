const router = require('express').Router();
const ctrl = require('../controllers/category.controller');
const { authenticate, isAdmin } = require('../middleware/auth.middleware');

router.get('/', ctrl.getAll);
router.post('/', authenticate, isAdmin, ctrl.create);
router.put('/:id', authenticate, isAdmin, ctrl.update);
router.delete('/:id', authenticate, isAdmin, ctrl.remove);

module.exports = router;
