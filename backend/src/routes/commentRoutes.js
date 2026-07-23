// Rute untuk komentar
const express = require('express');
const router = express.Router();
const { getAll, getByArticleId, create, approve, delete: deleteComment } = require('../controllers/commentController');
const { protect } = require('../middleware/auth');
const { authorize } = require('../middleware/roleCheck');

// Rute publik - lihat dan kirim komentar
router.get('/article/:id', getByArticleId);
router.post('/', create);

// Rute terproteksi - hanya admin
router.get('/', protect, authorize('admin'), getAll);
router.put('/:id/approve', protect, authorize('admin'), approve);
router.delete('/:id', protect, authorize('admin'), deleteComment);

module.exports = router;
