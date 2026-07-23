/**
 * Middleware Global Error Handler
 * Menangani semua error yang terjadi dalam aplikasi secara terpusat
 */

const multer = require('multer');

/**
 * Global error handler middleware
 * @param {Error} err - Object error
 * @param {Object} req - Request object
 * @param {Object} res - Response object
 * @param {Function} next - Next middleware function
 */
const errorHandler = (err, req, res, next) => {
  // Menampilkan error di console untuk keperluan debugging
  console.error('❌ Error:', err);

  // Menentukan status code (default: 500 Internal Server Error)
  let statusCode = err.statusCode || 500;
  let message = err.message || 'Terjadi kesalahan server';

  // Menangani error dari Multer (upload file)
  if (err instanceof multer.MulterError) {
    statusCode = 400;

    switch (err.code) {
      case 'LIMIT_FILE_SIZE':
        message = 'Ukuran file terlalu besar. Silakan upload file yang lebih kecil';
        break;
      case 'LIMIT_FILE_COUNT':
        message = 'Jumlah file melebihi batas yang diizinkan';
        break;
      case 'LIMIT_UNEXPECTED_FILE':
        message = 'Field file tidak sesuai dengan yang diharapkan';
        break;
      default:
        message = 'Terjadi kesalahan saat mengupload file';
        break;
    }
  }

  // Menangani error tipe file tidak diizinkan (dari fileFilter multer)
  if (err.message && err.message.includes('Tipe file tidak diizinkan')) {
    statusCode = 400;
  }

  // Mengirim response error dalam format JSON
  res.status(statusCode).json({
    success: false,
    message: message
  });
};

module.exports = errorHandler;
