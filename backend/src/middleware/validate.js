/**
 * Middleware Validasi Request
 * Menggunakan express-validator untuk memvalidasi data request
 */

const { validationResult } = require('express-validator');

/**
 * Middleware validate - Memeriksa hasil validasi dari express-validator
 * Jika ada error validasi, kembalikan response 400 dengan detail error
 * Jika tidak ada error, lanjutkan ke middleware/controller berikutnya
 */
const validate = (req, res, next) => {
  // Mengambil hasil validasi dari request
  const errors = validationResult(req);

  // Jika ada error validasi
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      errors: errors.array()
    });
  }

  // Jika tidak ada error, lanjutkan
  next();
};

module.exports = validate;
