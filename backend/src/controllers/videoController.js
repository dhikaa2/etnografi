// Controller untuk manajemen video
const Video = require('../models/Video');

// Ambil semua video dengan paginasi
const getAll = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const offset = (page - 1) * limit;

    const videos = await Video.findAll({ limit, offset });
    const total = await Video.count();
    const totalPages = Math.ceil(total / limit);

    res.json({
      success: true,
      data: videos,
      pagination: { page, limit, total, totalPages },
      message: 'Data video berhasil dimuat'
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Terjadi kesalahan server' });
  }
};

// Ambil video berdasarkan ID rumah adat
const getByRumahAdatId = async (req, res) => {
  try {
    const videos = await Video.findByRumahAdatId(req.params.rumahAdatId);
    res.json({ success: true, data: videos, message: 'Data video berhasil dimuat' });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Terjadi kesalahan server' });
  }
};

// Buat video baru
const create = async (req, res) => {
  try {
    const videoId = await Video.create(req.body);
    const video = await Video.findById(videoId);
    res.status(201).json({ success: true, data: video, message: 'Video berhasil ditambahkan' });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Terjadi kesalahan server' });
  }
};

// Hapus video
const deleteVideo = async (req, res) => {
  try {
    const result = await Video.delete(req.params.id);
    if (!result) {
      return res.status(404).json({ success: false, message: 'Video tidak ditemukan' });
    }
    res.json({ success: true, message: 'Video berhasil dihapus' });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Terjadi kesalahan server' });
  }
};

module.exports = { getAll, getByRumahAdatId, create, delete: deleteVideo };
