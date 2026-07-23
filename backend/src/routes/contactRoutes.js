// Rute untuk kontak/pesan
const express = require('express');
const router = express.Router();
const { getAll, getById, create, markAsRead, delete: deleteContact } = require('../controllers/contactController');
const { protect } = require('../middleware/auth');
const { authorize } = require('../middleware/roleCheck');
const validate = require('../middleware/validate');
const { createRules } = require('../validators/contactValidator');

// Rute publik - kirim pesan kontak
router.post('/', createRules, validate, create);

// Rute terproteksi - hanya admin
router.get('/', protect, authorize('admin'), getAll);
router.get('/:id', protect, authorize('admin'), getById);
router.put('/:id/read', protect, authorize('admin'), markAsRead);
router.delete('/:id', protect, authorize('admin'), deleteContact);

module.exports = router;
