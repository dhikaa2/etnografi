// Model Gallery - Mengelola galeri gambar rumah adat
const pool = require('../config/database');

const Gallery = {
  // Mengambil semua gambar galeri
  async findAll() {
    const [rows] = await pool.query(
      `SELECT g.*, ra.name as rumah_adat_name
       FROM gallery g
       LEFT JOIN rumah_adat ra ON g.rumah_adat_id = ra.id
       ORDER BY g.sort_order ASC, g.created_at DESC`
    );
    return rows;
  },

  // Mengambil gambar berdasarkan rumah adat
  async findByRumahAdatId(rumahAdatId) {
    const [rows] = await pool.query(
      'SELECT * FROM gallery WHERE rumah_adat_id = ? ORDER BY sort_order ASC, created_at DESC',
      [rumahAdatId]
    );
    return rows;
  },

  // Mencari gambar berdasarkan ID
  async findById(id) {
    const [rows] = await pool.query('SELECT * FROM gallery WHERE id = ?', [id]);
    return rows[0];
  },

  // Menambah gambar baru ke galeri
  async create(data) {
    const [result] = await pool.query(
      'INSERT INTO gallery (rumah_adat_id, image_url, caption, is_featured, sort_order) VALUES (?, ?, ?, ?, ?)',
      [data.rumah_adat_id, data.image_url, data.caption || null, data.is_featured || 0, data.sort_order || 0]
    );
    return result.insertId;
  },

  // Menghapus gambar dari galeri
  async delete(id) {
    const [result] = await pool.query('DELETE FROM gallery WHERE id = ?', [id]);
    return result.affectedRows;
  },

  // Mengambil gambar unggulan
  async findFeatured() {
    const [rows] = await pool.query(
      `SELECT g.*, ra.name as rumah_adat_name
       FROM gallery g
       LEFT JOIN rumah_adat ra ON g.rumah_adat_id = ra.id
       WHERE g.is_featured = 1
       ORDER BY g.sort_order ASC`
    );
    return rows;
  }
};

module.exports = Gallery;
