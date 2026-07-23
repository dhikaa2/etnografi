// Model Article - Mengelola artikel/berita
const pool = require('../config/database');

const Article = {
  // Mengambil semua artikel dengan paginasi dan filter
  async findAll(page = 1, limit = 10, filters = {}) {
    const offset = (page - 1) * limit;
    let whereClause = '';
    const conditions = [];
    const values = [];

    // Filter berdasarkan kategori
    if (filters.category_id) {
      conditions.push('a.category_id = ?');
      values.push(filters.category_id);
    }

    // Filter berdasarkan status
    if (filters.status) {
      conditions.push('a.status = ?');
      values.push(filters.status);
    }

    // Filter pencarian berdasarkan judul
    if (filters.search) {
      conditions.push('a.title LIKE ?');
      values.push(`%${filters.search}%`);
    }

    if (conditions.length > 0) {
      whereClause = 'WHERE ' + conditions.join(' AND ');
    }

    values.push(parseInt(limit), offset);

    const [rows] = await pool.query(
      `SELECT a.id, a.title, a.slug, a.cover_image, a.status, a.views, a.created_at, a.updated_at,
        c.name as category_name, u.name as author_name
       FROM articles a
       LEFT JOIN categories c ON a.category_id = c.id
       LEFT JOIN users u ON a.author_id = u.id
       ${whereClause}
       ORDER BY a.created_at DESC LIMIT ? OFFSET ?`,
      values
    );
    return rows;
  },

  // Mencari artikel berdasarkan ID
  async findById(id) {
    const [rows] = await pool.query(
      `SELECT a.*, c.name as category_name, u.name as author_name
       FROM articles a
       LEFT JOIN categories c ON a.category_id = c.id
       LEFT JOIN users u ON a.author_id = u.id
       WHERE a.id = ?`,
      [id]
    );
    return rows[0];
  },

  // Mencari artikel berdasarkan slug
  async findBySlug(slug) {
    const [rows] = await pool.query(
      `SELECT a.*, c.name as category_name, u.name as author_name
       FROM articles a
       LEFT JOIN categories c ON a.category_id = c.id
       LEFT JOIN users u ON a.author_id = u.id
       WHERE a.slug = ?`,
      [slug]
    );
    return rows[0];
  },

  // Membuat artikel baru
  async create(data) {
    const [result] = await pool.query(
      'INSERT INTO articles (title, slug, content, cover_image, category_id, author_id, status) VALUES (?, ?, ?, ?, ?, ?, ?)',
      [data.title, data.slug, data.content, data.cover_image || null, data.category_id || null, data.author_id, data.status || 'draft']
    );
    return result.insertId;
  },

  // Memperbarui artikel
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
      `UPDATE articles SET ${fields.join(', ')} WHERE id = ?`,
      values
    );
    return result.affectedRows;
  },

  // Menghapus artikel
  async delete(id) {
    const [result] = await pool.query('DELETE FROM articles WHERE id = ?', [id]);
    return result.affectedRows;
  },

  // Menghitung total artikel
  async count(filters = {}) {
    const conditions = [];
    const values = [];

    if (filters.category_id) {
      conditions.push('category_id = ?');
      values.push(filters.category_id);
    }
    if (filters.status) {
      conditions.push('status = ?');
      values.push(filters.status);
    }
    if (filters.search) {
      conditions.push('title LIKE ?');
      values.push(`%${filters.search}%`);
    }

    const whereClause = conditions.length > 0 ? 'WHERE ' + conditions.join(' AND ') : '';

    const [rows] = await pool.query(
      `SELECT COUNT(*) as total FROM articles ${whereClause}`,
      values
    );
    return rows[0].total;
  },

  // Menambah jumlah kunjungan artikel
  async incrementViews(id) {
    const [result] = await pool.query(
      'UPDATE articles SET views = views + 1 WHERE id = ?',
      [id]
    );
    return result.affectedRows;
  },

  // Mengambil artikel terbaru yang sudah dipublikasi
  async findLatest(limit = 5) {
    const [rows] = await pool.query(
      `SELECT a.id, a.title, a.slug, a.cover_image, a.views, a.created_at,
        c.name as category_name, u.name as author_name
       FROM articles a
       LEFT JOIN categories c ON a.category_id = c.id
       LEFT JOIN users u ON a.author_id = u.id
       WHERE a.status = 'published'
       ORDER BY a.created_at DESC LIMIT ?`,
      [parseInt(limit)]
    );
    return rows;
  }
};

module.exports = Article;
