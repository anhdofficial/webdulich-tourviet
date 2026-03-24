const router = require('express').Router();
const ctrl = require('../controllers/tour.controller');
const { authenticate, isAdmin } = require('../middleware/auth.middleware');
const { uploadSingle, uploadMultiple } = require('../middleware/upload.middleware');

// Public
router.get('/', ctrl.getAll);
router.get('/:id', ctrl.getOne);

// Admin only
router.get('/admin/list', authenticate, isAdmin, ctrl.getAllAdmin);
router.post('/', authenticate, isAdmin, uploadSingle, ctrl.create);
router.put('/:id', authenticate, isAdmin, uploadSingle, ctrl.update);
router.delete('/:id', authenticate, isAdmin, ctrl.remove);
router.post('/:id/images', authenticate, isAdmin, uploadMultiple, ctrl.addImages);

module.exports = router;
