// Rute untuk galeri
const express = require('express');
const router = express.Router();
const { getAll, getByRumahAdatId, upload, delete: deleteGallery, getFeatured } = require('../controllers/galleryController');
const { protect } = require('../middleware/auth');
const { authorize } = require('../middleware/roleCheck');
const { uploadImage } = require('../config/multer');

// Rute publik
router.get('/featured', getFeatured);
router.get('/rumah-adat/:id', getByRumahAdatId);
router.get('/', getAll);

// Rute terproteksi
router.post('/', protect, authorize('admin', 'editor'), uploadImage.single('image'), upload);
router.delete('/:id', protect, authorize('admin'), deleteGallery);

module.exports = router;
