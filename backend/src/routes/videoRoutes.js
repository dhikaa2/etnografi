// Rute untuk video
const express = require('express');
const router = express.Router();
const { getAll, getByRumahAdatId, create, delete: deleteVideo } = require('../controllers/videoController');
const { protect } = require('../middleware/auth');
const { authorize } = require('../middleware/roleCheck');

// Rute publik
router.get('/rumah-adat/:id', getByRumahAdatId);
router.get('/', getAll);

// Rute terproteksi
router.post('/', protect, authorize('admin', 'editor'), create);
router.delete('/:id', protect, authorize('admin'), deleteVideo);

module.exports = router;
