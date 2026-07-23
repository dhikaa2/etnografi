// Validasi untuk kontak/pesan
const { body } = require('express-validator');

const createRules = [
  body('name').notEmpty().withMessage('Nama wajib diisi').trim(),
  body('email').isEmail().withMessage('Email tidak valid'),
  body('subject').notEmpty().withMessage('Subjek wajib diisi').trim(),
  body('message').notEmpty().withMessage('Pesan wajib diisi')
];

module.exports = { createRules };
