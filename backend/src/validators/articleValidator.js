// Validasi untuk artikel
const { body } = require('express-validator');

const createRules = [
  body('title').notEmpty().withMessage('Judul artikel wajib diisi').trim(),
  body('content').notEmpty().withMessage('Konten artikel wajib diisi'),
  body('category_id').optional().isInt().withMessage('ID kategori harus berupa angka'),
  body('status').optional().isIn(['draft', 'published']).withMessage('Status harus draft atau published')
];

const updateRules = [
  body('title').optional().notEmpty().withMessage('Judul artikel tidak boleh kosong').trim(),
  body('content').optional().notEmpty().withMessage('Konten artikel tidak boleh kosong'),
  body('category_id').optional().isInt().withMessage('ID kategori harus berupa angka'),
  body('status').optional().isIn(['draft', 'published']).withMessage('Status harus draft atau published')
];

module.exports = { createRules, updateRules };
