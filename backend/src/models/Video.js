// Model Video - Mengelola video rumah adat
const pool = require('../config/database');

const Video = {
  // Mengambil semua video
  async findAll() {
    const [rows] = await pool.query(
      `SELECT v.*, ra.name as rumah_adat_name
       FROM videos v
       LEFT JOIN rumah_adat ra ON v.rumah_adat_id = ra.id
       ORDER BY v.created_at DESC`
    );
    return rows;
  },

  // Mengambil video berdasarkan rumah adat
  async findByRumahAdatId(rumahAdatId) {
    const [rows] = await pool.query(
      'SELECT * FROM videos WHERE rumah_adat_id = ? ORDER BY created_at DESC',
      [rumahAdatId]
    );
    return rows;
  },

  // Mencari video berdasarkan ID
  async findById(id) {
    const [rows] = await pool.query('SELECT * FROM videos WHERE id = ?', [id]);
    return rows[0];
  },

  // Menambah video baru
  async create(data) {
    const [result] = await pool.query(
      'INSERT INTO videos (rumah_adat_id, title, video_url, thumbnail_url, description) VALUES (?, ?, ?, ?, ?)',
      [data.rumah_adat_id, data.title, data.video_url, data.thumbnail_url || null, data.description || null]
    );
    return result.insertId;
  },

  // Menghapus video
  async delete(id) {
    const [result] = await pool.query('DELETE FROM videos WHERE id = ?', [id]);
    return result.affectedRows;
  }
};

module.exports = Video;
