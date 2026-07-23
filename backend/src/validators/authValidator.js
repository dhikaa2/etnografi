// Validasi untuk autentikasi
const { body } = require('express-validator');

const loginRules = [
  body('email').isEmail().withMessage('Email tidak valid'),
  body('password').notEmpty().withMessage('Password wajib diisi')
];

const registerRules = [
  body('name').notEmpty().withMessage('Nama wajib diisi').trim(),
  body('username').notEmpty().withMessage('Username wajib diisi').trim().isLength({ min: 3 }).withMessage('Username minimal 3 karakter'),
  body('email').isEmail().withMessage('Email tidak valid'),
  body('password').isLength({ min: 6 }).withMessage('Password minimal 6 karakter')
];

module.exports = { loginRules, registerRules };
