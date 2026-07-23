// Rute untuk manajemen pengguna
const express = require('express');
const router = express.Router();
const { getAll, getById, create, update, delete: deleteUser } = require('../controllers/userController');
const { protect } = require('../middleware/auth');
const { authorize } = require('../middleware/roleCheck');

// Semua rute memerlukan autentikasi dan otorisasi admin
router.use(protect, authorize('admin'));

router.route('/').get(getAll).post(create);
router.route('/:id').get(getById).put(update).delete(deleteUser);

module.exports = router;
