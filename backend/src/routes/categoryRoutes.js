// Rute untuk kategori
const express = require('express');
const router = express.Router();
const { getAll, getById, create, update, delete: deleteCategory } = require('../controllers/categoryController');
const { protect } = require('../middleware/auth');
const { authorize } = require('../middleware/roleCheck');

// Rute publik
router.get('/', getAll);
router.get('/:id', getById);

// Rute terproteksi - hanya admin
router.post('/', protect, authorize('admin'), create);
router.put('/:id', protect, authorize('admin'), update);
router.delete('/:id', protect, authorize('admin'), deleteCategory);

module.exports = router;
