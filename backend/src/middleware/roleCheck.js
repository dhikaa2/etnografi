/**
 * Middleware Pemeriksaan Role/Peran User
 * Membatasi akses berdasarkan role user yang sudah terautentikasi
 */

/**
 * Middleware authorize - Memeriksa apakah user memiliki role yang diizinkan
 * @param  {...string} roles - Daftar role yang diizinkan (contoh: 'admin', 'editor')
 * @returns {Function} Middleware function
 */
const authorize = (...roles) => {
  return (req, res, next) => {
    // Memeriksa apakah role user termasuk dalam daftar role yang diizinkan
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        message: 'Anda tidak memiliki akses untuk resource ini'
      });
    }

    // Jika role sesuai, lanjutkan ke middleware/controller berikutnya
    next();
  };
};

module.exports = { authorize };
