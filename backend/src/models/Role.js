// Model Role - Mengelola data peran pengguna
const pool = require('../config/database');

const Role = {
  // Mengambil semua peran
  async findAll() {
    const [rows] = await pool.query('SELECT * FROM roles ORDER BY id ASC');
    return rows;
  },

  // Mencari peran berdasarkan ID
  async findById(id) {
    const [rows] = await pool.query('SELECT * FROM roles WHERE id = ?', [id]);
    return rows[0];
  }
};

module.exports = Role;
