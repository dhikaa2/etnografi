// Rute untuk autentikasi
const express = require('express');
const router = express.Router();
const { login, register, getMe, logout } = require('../controllers/authController');
const { protect } = require('../middleware/auth');
const { authorize } = require('../middleware/roleCheck');
const validate = require('../middleware/validate');
const { loginRules, registerRules } = require('../validators/authValidator');
const { authLimiter } = require('../middleware/rateLimiter');

router.post('/login', authLimiter, loginRules, validate, login);
router.post('/register', protect, authorize('admin'), registerRules, validate, register);
router.get('/me', protect, getMe);
router.post('/logout', protect, logout);

module.exports = router;
