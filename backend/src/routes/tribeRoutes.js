// Rute untuk suku
const express = require('express');
const router = express.Router();
const { getAll, getById, create, update, delete: deleteTribe } = require('../controllers/tribeController');
const { protect } = require('../middleware/auth');
const { authorize } = require('../middleware/roleCheck');

// Rute publik
router.get('/', getAll);
router.get('/:id', getById);

// Rute terproteksi - admin dan editor
router.post('/', protect, authorize('admin', 'editor'), create);
router.put('/:id', protect, authorize('admin', 'editor'), update);

// Rute terproteksi - hanya admin
router.delete('/:id', protect, authorize('admin'), deleteTribe);

module.exports = router;
