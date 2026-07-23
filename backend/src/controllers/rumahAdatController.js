// Controller untuk manajemen rumah adat
const RumahAdat = require('../models/RumahAdat');
const slugify = require('slugify');

// Ambil semua rumah adat dengan paginasi dan filter
const getAll = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const offset = (page - 1) * limit;

    // Ambil filter dari query parameter
    const filters = {};
    if (req.query.tribe_id) filters.tribe_id = req.query.tribe_id;
    if (req.query.regency_id) filters.regency_id = req.query.regency_id;
    if (req.query.category_id) filters.category_id = req.query.category_id;

    const rumahAdat = await RumahAdat.findAll({ limit, offset, filters });
    const total = await RumahAdat.count(filters);
    const totalPages = Math.ceil(total / limit);

    res.json({
      success: true,
      data: rumahAdat,
      pagination: { page, limit, total, totalPages },
      message: 'Data rumah adat berhasil dimuat'
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Terjadi kesalahan server' });
  }
};

// Ambil rumah adat berdasarkan ID
const getById = async (req, res) => {
  try {
    const rumahAdat = await RumahAdat.findById(req.params.id);
    if (!rumahAdat) {
      return res.status(404).json({ success: false, message: 'Rumah adat tidak ditemukan' });
    }
    res.json({ success: true, data: rumahAdat, message: 'Data rumah adat berhasil dimuat' });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Terjadi kesalahan server' });
  }
};

// Ambil rumah adat berdasarkan slug (dan tambah jumlah tampilan)
const getBySlug = async (req, res) => {
  try {
    const rumahAdat = await RumahAdat.findBySlug(req.params.slug);
    if (!rumahAdat) {
      return res.status(404).json({ success: false, message: 'Rumah adat tidak ditemukan' });
    }

    // Tambah jumlah tampilan setelah ditemukan
    await RumahAdat.incrementViews(rumahAdat.id);

    res.json({ success: true, data: rumahAdat, message: 'Data rumah adat berhasil dimuat' });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Terjadi kesalahan server' });
  }
};

// Buat rumah adat baru
const create = async (req, res) => {
  try {
    const data = { ...req.body };

    // Buat slug dari nama menggunakan slugify
    data.slug = slugify(data.name, { lower: true, strict: true });

    const rumahAdatId = await RumahAdat.create(data);
    const rumahAdat = await RumahAdat.findById(rumahAdatId);

    res.status(201).json({ success: true, data: rumahAdat, message: 'Rumah adat berhasil ditambahkan' });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Terjadi kesalahan server' });
  }
};

// Perbarui data rumah adat
const update = async (req, res) => {
  try {
    const { id } = req.params;
    const data = { ...req.body };

    // Perbarui slug jika nama diubah
    if (data.name) {
      data.slug = slugify(data.name, { lower: true, strict: true });
    }

    const result = await RumahAdat.update(id, data);
    if (!result) {
      return res.status(404).json({ success: false, message: 'Rumah adat tidak ditemukan' });
    }

    const rumahAdat = await RumahAdat.findById(id);
    res.json({ success: true, data: rumahAdat, message: 'Rumah adat berhasil diperbarui' });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Terjadi kesalahan server' });
  }
};

// Hapus rumah adat
const deleteRumahAdat = async (req, res) => {
  try {
    const result = await RumahAdat.delete(req.params.id);
    if (!result) {
      return res.status(404).json({ success: false, message: 'Rumah adat tidak ditemukan' });
    }
    res.json({ success: true, message: 'Rumah adat berhasil dihapus' });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Terjadi kesalahan server' });
  }
};

// Ambil rumah adat unggulan
const getFeatured = async (req, res) => {
  try {
    const featured = await RumahAdat.getFeatured();
    res.json({ success: true, data: featured, message: 'Data rumah adat unggulan berhasil dimuat' });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Terjadi kesalahan server' });
  }
};

// Cari rumah adat berdasarkan kata kunci
const search = async (req, res) => {
  try {
    const { q } = req.query;
    if (!q) {
      return res.status(400).json({ success: false, message: 'Kata kunci pencarian diperlukan' });
    }

    const results = await RumahAdat.findAll({ search: q });
    res.json({ success: true, data: results, message: 'Hasil pencarian berhasil dimuat' });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Terjadi kesalahan server' });
  }
};

module.exports = { getAll, getById, getBySlug, create, update, delete: deleteRumahAdat, getFeatured, search };
