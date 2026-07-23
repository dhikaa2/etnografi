// Controller untuk manajemen artikel
const Article = require('../models/Article');
const slugify = require('slugify');

// Ambil semua artikel dengan paginasi
const getAll = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const offset = (page - 1) * limit;

    const articles = await Article.findAll({ limit, offset });
    const total = await Article.count();
    const totalPages = Math.ceil(total / limit);

    res.json({
      success: true,
      data: articles,
      pagination: { page, limit, total, totalPages },
      message: 'Data artikel berhasil dimuat'
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Terjadi kesalahan server' });
  }
};

// Ambil artikel berdasarkan ID
const getById = async (req, res) => {
  try {
    const article = await Article.findById(req.params.id);
    if (!article) {
      return res.status(404).json({ success: false, message: 'Artikel tidak ditemukan' });
    }
    res.json({ success: true, data: article, message: 'Data artikel berhasil dimuat' });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Terjadi kesalahan server' });
  }
};

// Ambil artikel berdasarkan slug (dan tambah jumlah tampilan)
const getBySlug = async (req, res) => {
  try {
    const article = await Article.findBySlug(req.params.slug);
    if (!article) {
      return res.status(404).json({ success: false, message: 'Artikel tidak ditemukan' });
    }

    // Tambah jumlah tampilan setelah ditemukan
    await Article.incrementViews(article.id);

    res.json({ success: true, data: article, message: 'Data artikel berhasil dimuat' });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Terjadi kesalahan server' });
  }
};

// Buat artikel baru
const create = async (req, res) => {
  try {
    const data = { ...req.body };

    // Buat slug dari judul menggunakan slugify
    data.slug = slugify(data.title, { lower: true, strict: true });

    // Set author_id dari pengguna yang login
    data.author_id = req.user.id;

    const articleId = await Article.create(data);
    const article = await Article.findById(articleId);

    res.status(201).json({ success: true, data: article, message: 'Artikel berhasil ditambahkan' });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Terjadi kesalahan server' });
  }
};

// Perbarui artikel
const update = async (req, res) => {
  try {
    const { id } = req.params;
    const data = { ...req.body };

    // Perbarui slug jika judul diubah
    if (data.title) {
      data.slug = slugify(data.title, { lower: true, strict: true });
    }

    const result = await Article.update(id, data);
    if (!result) {
      return res.status(404).json({ success: false, message: 'Artikel tidak ditemukan' });
    }

    const article = await Article.findById(id);
    res.json({ success: true, data: article, message: 'Artikel berhasil diperbarui' });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Terjadi kesalahan server' });
  }
};

// Hapus artikel
const deleteArticle = async (req, res) => {
  try {
    const result = await Article.delete(req.params.id);
    if (!result) {
      return res.status(404).json({ success: false, message: 'Artikel tidak ditemukan' });
    }
    res.json({ success: true, message: 'Artikel berhasil dihapus' });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Terjadi kesalahan server' });
  }
};

// Ambil artikel terbaru
const getLatest = async (req, res) => {
  try {
    const limit = parseInt(req.query.limit) || 5;
    const articles = await Article.getLatest(limit);
    res.json({ success: true, data: articles, message: 'Data artikel terbaru berhasil dimuat' });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Terjadi kesalahan server' });
  }
};

module.exports = { getAll, getById, getBySlug, create, update, delete: deleteArticle, getLatest };
