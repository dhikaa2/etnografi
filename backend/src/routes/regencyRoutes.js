// Rute untuk kabupaten
const express = require('express');
const router = express.Router();
const { getAll, getById, create, update, delete: deleteRegency } = require('../controllers/regencyController');
const { protect } = require('../middleware/auth');
const { authorize } = require('../middleware/roleCheck');

// Rute publik
router.get('/', getAll);
router.get('/:id', getById);

// Rute terproteksi - hanya admin
router.post('/', protect, authorize('admin'), create);
router.put('/:id', protect, authorize('admin'), update);
router.delete('/:id', protect, authorize('admin'), deleteRegency);

module.exports = router;
