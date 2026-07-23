// Rute untuk rumah adat
const express = require('express');
const router = express.Router();
const { getAll, getById, getBySlug, create, update, delete: deleteRumahAdat, getFeatured, search } = require('../controllers/rumahAdatController');
const { protect } = require('../middleware/auth');
const { authorize } = require('../middleware/roleCheck');
const validate = require('../middleware/validate');
const { createRules, updateRules } = require('../validators/rumahAdatValidator');

// Rute publik
router.get('/featured', getFeatured);
router.get('/search', search);
router.get('/', getAll);
router.get('/:slug', getBySlug);

// Rute terproteksi
router.post('/', protect, authorize('admin', 'editor'), createRules, validate, create);
router.put('/:id', protect, authorize('admin', 'editor'), updateRules, validate, update);
router.delete('/:id', protect, authorize('admin'), deleteRumahAdat);

module.exports = router;
