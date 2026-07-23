// Rute untuk artikel
const express = require('express');
const router = express.Router();
const { getAll, getById, getBySlug, create, update, delete: deleteArticle, getLatest } = require('../controllers/articleController');
const { protect } = require('../middleware/auth');
const { authorize } = require('../middleware/roleCheck');
const validate = require('../middleware/validate');
const { createRules, updateRules } = require('../validators/articleValidator');

// Rute publik
router.get('/latest', getLatest);
router.get('/', getAll);
router.get('/:slug', getBySlug);

// Rute terproteksi
router.post('/', protect, authorize('admin', 'editor'), createRules, validate, create);
router.put('/:id', protect, authorize('admin', 'editor'), updateRules, validate, update);
router.delete('/:id', protect, authorize('admin'), deleteArticle);

module.exports = router;
