// Rute untuk distrik/kecamatan
const express = require('express');
const router = express.Router();
const { getAll, getById, getByRegencyId, create, update, delete: deleteDistrict } = require('../controllers/districtController');
const { protect } = require('../middleware/auth');
const { authorize } = require('../middleware/roleCheck');

// Rute publik
router.get('/regency/:id', getByRegencyId);
router.get('/', getAll);
router.get('/:id', getById);

// Rute terproteksi - admin dan editor
router.post('/', protect, authorize('admin', 'editor'), create);
router.put('/:id', protect, authorize('admin', 'editor'), update);

// Rute terproteksi - hanya admin
router.delete('/:id', protect, authorize('admin'), deleteDistrict);

module.exports = router;
