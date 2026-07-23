// Rute untuk referensi
const express = require('express');
const router = express.Router();
const { getAll, getByRumahAdatId, create, delete: deleteReference } = require('../controllers/referenceController');
const { protect } = require('../middleware/auth');
const { authorize } = require('../middleware/roleCheck');

// Rute publik
router.get('/rumah-adat/:id', getByRumahAdatId);

// Rute terproteksi - admin dan editor
router.get('/', protect, authorize('admin', 'editor'), getAll);
router.post('/', protect, authorize('admin', 'editor'), create);

// Rute terproteksi - hanya admin
router.delete('/:id', protect, authorize('admin'), deleteReference);

module.exports = router;
