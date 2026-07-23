// Rute untuk log aktivitas
const express = require('express');
const router = express.Router();
const { getAll, getByUserId } = require('../controllers/activityLogController');
const { protect } = require('../middleware/auth');
const { authorize } = require('../middleware/roleCheck');

// Semua rute memerlukan autentikasi dan otorisasi admin
router.use(protect, authorize('admin'));

router.get('/', getAll);
router.get('/user/:id', getByUserId);

module.exports = router;
