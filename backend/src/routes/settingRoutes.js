// Rute untuk pengaturan
const express = require('express');
const router = express.Router();
const { getAll, getByKey, update } = require('../controllers/settingController');
const { protect } = require('../middleware/auth');
const { authorize } = require('../middleware/roleCheck');

// Rute publik
router.get('/', getAll);
router.get('/:key', getByKey);

// Rute terproteksi - hanya admin
router.put('/:key', protect, authorize('admin'), update);

module.exports = router;
