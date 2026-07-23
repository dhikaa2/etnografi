// Rute untuk acara/event
const express = require('express');
const router = express.Router();
const { getAll, getById, getBySlug, create, update, delete: deleteEvent, getUpcoming } = require('../controllers/eventController');
const { protect } = require('../middleware/auth');
const { authorize } = require('../middleware/roleCheck');

// Rute publik
router.get('/upcoming', getUpcoming);
router.get('/', getAll);
router.get('/:slug', getBySlug);

// Rute terproteksi - admin dan editor
router.post('/', protect, authorize('admin', 'editor'), create);
router.put('/:id', protect, authorize('admin', 'editor'), update);

// Rute terproteksi - hanya admin
router.delete('/:id', protect, authorize('admin'), deleteEvent);

module.exports = router;
