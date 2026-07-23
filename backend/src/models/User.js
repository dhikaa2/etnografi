// Model User - Mengelola data pengguna sistem
const pool = require('../config/database');

const User = {
  // Mengambil semua pengguna dengan paginasi
  async findAll(page = 1, limit = 10) {
    const offset = (page - 1) * limit;
    const [rows] = await pool.query(
      'SELECT u.id, u.name, u.username, u.email, u.avatar, u.is_active, u.created_at, r.name as role FROM users u LEFT JOIN roles r ON u.role_id = r.id ORDER BY u.created_at DESC LIMIT ? OFFSET ?',
      [parseInt(limit), offset]
    );
    return rows;
  },

  // Mencari pengguna berdasarkan ID
  async findById(id) {
    const [rows] = await pool.query(
      'SELECT u.id, u.name, u.username, u.email, u.avatar, u.is_active, u.role_id, u.created_at, r.name as role FROM users u LEFT JOIN roles r ON u.role_id = r.id WHERE u.id = ?',
      [id]
    );
    return rows[0];
  },

  // Mencari pengguna berdasarkan email (untuk login)
  async findByEmail(email) {
    const [rows] = await pool.query(
      'SELECT u.*, r.name as role FROM users u LEFT JOIN roles r ON u.role_id = r.id WHERE u.email = ?',
      [email]
    );
    return rows[0];
  },

  // Mencari pengguna berdasarkan username
  async findByUsername(username) {
    const [rows] = await pool.query(
      'SELECT u.*, r.name as role FROM users u LEFT JOIN roles r ON u.role_id = r.id WHERE u.username = ?',
      [username]
    );
    return rows[0];
  },

  // Membuat pengguna baru
  async create(data) {
    const [result] = await pool.query(
      'INSERT INTO users (role_id, name, username, email, password, avatar) VALUES (?, ?, ?, ?, ?, ?)',
      [data.role_id, data.name, data.username, data.email, data.password, data.avatar || null]
    );
    return result.insertId;
  },

  // Memperbarui data pengguna
  async update(id, data) {
    const fields = [];
    const values = [];
    Object.keys(data).forEach(key => {
      if (data[key] !== undefined) {
        fields.push(`${key} = ?`);
        values.push(data[key]);
      }
    });
    values.push(id);
    const [result] = await pool.query(
      `UPDATE users SET ${fields.join(', ')} WHERE id = ?`,
      values
    );
    return result.affectedRows;
  },

  // Menghapus pengguna
  async delete(id) {
    const [result] = await pool.query('DELETE FROM users WHERE id = ?', [id]);
    return result.affectedRows;
  },

  // Menghitung total pengguna
  async count() {
    const [rows] = await pool.query('SELECT COUNT(*) as total FROM users');
    return rows[0].total;
  }
};

module.exports = User;
