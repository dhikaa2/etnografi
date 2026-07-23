/**
 * Middleware Rate Limiter
 * Membatasi jumlah request untuk mencegah penyalahgunaan API
 */

const rateLimit = require('express-rate-limit');

/**
 * Rate limiter untuk API umum
 * Membatasi maksimal 100 request per 15 menit per IP
 */
const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // Jendela waktu: 15 menit
  max: 100,                  // Maksimal 100 request per jendela waktu
  message: {
    success: false,
    message: 'Terlalu banyak request'
  },
  standardHeaders: true,     // Mengembalikan info rate limit di header `RateLimit-*`
  legacyHeaders: false       // Menonaktifkan header `X-RateLimit-*`
});

/**
 * Rate limiter untuk autentikasi (login/register)
 * Membatasi maksimal 10 percobaan per 15 menit per IP
 * Lebih ketat untuk mencegah brute force attack
 */
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // Jendela waktu: 15 menit
  max: 10,                   // Maksimal 10 percobaan per jendela waktu
  message: {
    success: false,
    message: 'Terlalu banyak percobaan login'
  },
  standardHeaders: true,
  legacyHeaders: false
});

module.exports = { apiLimiter, authLimiter };
