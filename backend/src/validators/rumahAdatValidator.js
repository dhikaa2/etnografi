// Validasi untuk data rumah adat
const { body } = require('express-validator');

const createRules = [
  body('name').notEmpty().withMessage('Nama rumah adat wajib diisi').trim(),
  body('regency_id').notEmpty().withMessage('Kabupaten wajib dipilih').isInt().withMessage('ID kabupaten harus berupa angka'),
  body('district_id').optional().isInt().withMessage('ID distrik harus berupa angka'),
  body('tribe_id').optional().isInt().withMessage('ID suku harus berupa angka'),
  body('status').optional().isIn(['draft', 'published']).withMessage('Status harus draft atau published')
];

const updateRules = [
  body('name').optional().notEmpty().withMessage('Nama rumah adat tidak boleh kosong').trim(),
  body('regency_id').optional().isInt().withMessage('ID kabupaten harus berupa angka'),
  body('district_id').optional().isInt().withMessage('ID distrik harus berupa angka'),
  body('tribe_id').optional().isInt().withMessage('ID suku harus berupa angka'),
  body('status').optional().isIn(['draft', 'published']).withMessage('Status harus draft atau published')
];

module.exports = { createRules, updateRules };
