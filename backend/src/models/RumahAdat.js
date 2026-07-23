// Model RumahAdat - Mengelola data rumah adat tradisional
const pool = require('../config/database');

const RumahAdat = {
  // Mengambil semua rumah adat dengan paginasi dan filter
  async findAll(page = 1, limit = 10, filters = {}) {
    const offset = (page - 1) * limit;
    let whereClause = '';
    const conditions = [];
    const values = [];

    // Filter berdasarkan kabupaten
    if (filters.regency_id) {
      conditions.push('ra.regency_id = ?');
      values.push(filters.regency_id);
    }

    // Filter berdasarkan suku
    if (filters.tribe_id) {
      conditions.push('ra.tribe_id = ?');
      values.push(filters.tribe_id);
    }

    // Filter berdasarkan status
    if (filters.status) {
      conditions.push('ra.status = ?');
      values.push(filters.status);
    }

    // Filter pencarian berdasarkan nama
    if (filters.search) {
      conditions.push('ra.name LIKE ?');
      values.push(`%${filters.search}%`);
    }

    if (conditions.length > 0) {
      whereClause = 'WHERE ' + conditions.join(' AND ');
    }

    values.push(parseInt(limit), offset);

    const [rows] = await pool.query(
      `SELECT ra.id, ra.name, ra.slug, ra.cover_image, ra.location, ra.is_featured, ra.status, ra.views, ra.created_at,
        reg.name as regency_name, d.name as district_name, t.name as tribe_name
       FROM rumah_adat ra
       LEFT JOIN regencies reg ON ra.regency_id = reg.id
       LEFT JOIN districts d ON ra.district_id = d.id
       LEFT JOIN tribes t ON ra.tribe_id = t.id
       ${whereClause}
       ORDER BY ra.created_at DESC LIMIT ? OFFSET ?`,
      values
    );
    return rows;
  },

  // Mencari rumah adat berdasarkan ID
  async findById(id) {
    const [rows] = await pool.query(
      `SELECT ra.*, reg.name as regency_name, d.name as district_name, t.name as tribe_name
       FROM rumah_adat ra
       LEFT JOIN regencies reg ON ra.regency_id = reg.id
       LEFT JOIN districts d ON ra.district_id = d.id
       LEFT JOIN tribes t ON ra.tribe_id = t.id
       WHERE ra.id = ?`,
      [id]
    );
    return rows[0];
  },

  // Mencari rumah adat berdasarkan slug (untuk URL)
  async findBySlug(slug) {
    const [rows] = await pool.query(
      `SELECT ra.*, reg.name as regency_name, d.name as district_name, t.name as tribe_name
       FROM rumah_adat ra
       LEFT JOIN regencies reg ON ra.regency_id = reg.id
       LEFT JOIN districts d ON ra.district_id = d.id
       LEFT JOIN tribes t ON ra.tribe_id = t.id
       WHERE ra.slug = ?`,
      [slug]
    );
    return rows[0];
  },

  // Membuat data rumah adat baru
  async create(data) {
    const [result] = await pool.query(
      `INSERT INTO rumah_adat (name, slug, cover_image, regency_id, district_id, tribe_id, history, philosophy, architecture, building_materials, function_desc, uniqueness, location, latitude, longitude, google_maps_url, is_featured, status)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        data.name, data.slug, data.cover_image || null,
        data.regency_id || null, data.district_id || null, data.tribe_id || null,
        data.history || null, data.philosophy || null, data.architecture || null,
        data.building_materials || null, data.function_desc || null, data.uniqueness || null,
        data.location || null, data.latitude || null, data.longitude || null,
        data.google_maps_url || null, data.is_featured || 0, data.status || 'draft'
      ]
    );
    return result.insertId;
  },

  // Memperbarui data rumah adat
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
      `UPDATE rumah_adat SET ${fields.join(', ')} WHERE id = ?`,
      values
    );
    return result.affectedRows;
  },

  // Menghapus rumah adat
  async delete(id) {
    const [result] = await pool.query('DELETE FROM rumah_adat WHERE id = ?', [id]);
    return result.affectedRows;
  },

  // Menghitung total rumah adat dengan filter opsional
  async count(filters = {}) {
    const conditions = [];
    const values = [];

    if (filters.regency_id) {
      conditions.push('regency_id = ?');
      values.push(filters.regency_id);
    }
    if (filters.tribe_id) {
      conditions.push('tribe_id = ?');
      values.push(filters.tribe_id);
    }
    if (filters.status) {
      conditions.push('status = ?');
      values.push(filters.status);
    }
    if (filters.search) {
      conditions.push('name LIKE ?');
      values.push(`%${filters.search}%`);
    }

    const whereClause = conditions.length > 0 ? 'WHERE ' + conditions.join(' AND ') : '';

    const [rows] = await pool.query(
      `SELECT COUNT(*) as total FROM rumah_adat ${whereClause}`,
      values
    );
    return rows[0].total;
  },

  // Menambah jumlah kunjungan
  async incrementViews(id) {
    const [result] = await pool.query(
      'UPDATE rumah_adat SET views = views + 1 WHERE id = ?',
      [id]
    );
    return result.affectedRows;
  },

  // Mengambil rumah adat unggulan
  async findFeatured() {
    const [rows] = await pool.query(
      `SELECT ra.id, ra.name, ra.slug, ra.cover_image, ra.location, ra.views,
        reg.name as regency_name, d.name as district_name, t.name as tribe_name
       FROM rumah_adat ra
       LEFT JOIN regencies reg ON ra.regency_id = reg.id
       LEFT JOIN districts d ON ra.district_id = d.id
       LEFT JOIN tribes t ON ra.tribe_id = t.id
       WHERE ra.is_featured = 1 AND ra.status = 'published'
       ORDER BY ra.created_at DESC`
    );
    return rows;
  }
};

module.exports = RumahAdat;
