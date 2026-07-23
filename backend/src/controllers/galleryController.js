// Controller untuk manajemen galeri gambar
const Gallery = require('../models/Gallery');

// Ambil semua galeri dengan paginasi
const getAll = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const offset = (page - 1) * limit;

    const galleries = await Gallery.findAll({ limit, offset });
    const total = await Gallery.count();
    const totalPages = Math.ceil(total / limit);

    res.json({
      success: true,
      data: galleries,
      pagination: { page, limit, total, totalPages },
      message: 'Data galeri berhasil dimuat'
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Terjadi kesalahan server' });
  }
};

// Ambil galeri berdasarkan ID rumah adat
const getByRumahAdatId = async (req, res) => {
  try {
    const galleries = await Gallery.findByRumahAdatId(req.params.rumahAdatId);
    res.json({ success: true, data: galleries, message: 'Data galeri berhasil dimuat' });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Terjadi kesalahan server' });
  }
};

// Unggah gambar ke galeri
const upload = async (req, res) => {
  try {
    // Periksa apakah file berhasil diunggah
    if (!req.file) {
      return res.status(400).json({ success: false, message: 'File gambar diperlukan' });
    }

    const { caption, rumah_adat_id } = req.body;
    const image_url = `/uploads/images/${req.file.filename}`;

    const galleryId = await Gallery.create({
      image_url,
      caption,
      rumah_adat_id
    });

    const gallery = await Gallery.findById(galleryId);
    res.status(201).json({ success: true, data: gallery, message: 'Gambar berhasil diunggah' });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Terjadi kesalahan server' });
  }
};

// Hapus gambar dari galeri
const deleteGallery = async (req, res) => {
  try {
    const result = await Gallery.delete(req.params.id);
    if (!result) {
      return res.status(404).json({ success: false, message: 'Gambar tidak ditemukan' });
    }
    res.json({ success: true, message: 'Gambar berhasil dihapus' });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Terjadi kesalahan server' });
  }
};

// Ambil galeri unggulan
const getFeatured = async (req, res) => {
  try {
    const featured = await Gallery.getFeatured();
    res.json({ success: true, data: featured, message: 'Data galeri unggulan berhasil dimuat' });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Terjadi kesalahan server' });
  }
};

module.exports = { getAll, getByRumahAdatId, upload, delete: deleteGallery, getFeatured };
