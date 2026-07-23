/**
 * Middleware Autentikasi JWT
 * Memverifikasi token JWT untuk melindungi route yang memerlukan autentikasi
 */

const jwt = require('jsonwebtoken');
const pool = require('../config/database');

/**
 * Middleware protect - Verifikasi token JWT
 * Mengecek token dari header Authorization (Bearer) atau cookie
 * Jika valid, data user ditambahkan ke req.user
 */
const protect = async (req, res, next) => {
  try {
    let token;

    // Mengecek token dari header Authorization (format: Bearer <token>)
    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
      token = req.headers.authorization.split(' ')[1];
    }
    // Mengecek token dari cookie
    else if (req.cookies && req.cookies.token) {
      token = req.cookies.token;
    }

    // Jika token tidak ditemukan, tolak akses
    if (!token) {
      return res.status(401).json({
        success: false,
        message: 'Akses ditolak. Token tidak ditemukan'
      });
    }

    // Verifikasi token JWT
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Mengambil data user dari database berdasarkan ID dari token (tanpa password)
    const [rows] = await pool.query(
      'SELECT id, nama, email, role, created_at, updated_at FROM users WHERE id = ?',
      [decoded.id]
    );

    // Jika user tidak ditemukan di database
    if (rows.length === 0) {
      return res.status(401).json({
        success: false,
        message: 'User tidak ditemukan'
      });
    }

    // Menyimpan data user ke request object untuk digunakan di middleware/controller selanjutnya
    req.user = rows[0];
    next();
  } catch (error) {
    // Jika token tidak valid atau kadaluarsa
    return res.status(401).json({
      success: false,
      message: 'Token tidak valid atau sudah kadaluarsa'
    });
  }
};

module.exports = { protect };
