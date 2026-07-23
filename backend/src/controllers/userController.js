// Controller untuk manajemen pengguna
const bcrypt = require('bcryptjs');
const User = require('../models/User');

// Ambil semua pengguna dengan paginasi
const getAll = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const offset = (page - 1) * limit;

    const users = await User.findAll({ limit, offset });
    const total = await User.count();
    const totalPages = Math.ceil(total / limit);

    res.json({
      success: true,
      data: users,
      pagination: { page, limit, total, totalPages },
      message: 'Data pengguna berhasil dimuat'
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Terjadi kesalahan server' });
  }
};

// Ambil pengguna berdasarkan ID
const getById = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).json({ success: false, message: 'Pengguna tidak ditemukan' });
    }
    res.json({ success: true, data: user, message: 'Data pengguna berhasil dimuat' });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Terjadi kesalahan server' });
  }
};

// Buat pengguna baru
const create = async (req, res) => {
  try {
    const { name, username, email, password, role_id } = req.body;

    // Hash password sebelum disimpan
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const userId = await User.create({
      name,
      username,
      email,
      password: hashedPassword,
      role_id: role_id || 2
    });

    const user = await User.findById(userId);
    res.status(201).json({ success: true, data: user, message: 'Pengguna berhasil dibuat' });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Terjadi kesalahan server' });
  }
};

// Perbarui data pengguna
const update = async (req, res) => {
  try {
    const { id } = req.params;
    const updateData = { ...req.body };

    // Jika password diperbarui, hash password baru
    if (updateData.password) {
      const salt = await bcrypt.genSalt(10);
      updateData.password = await bcrypt.hash(updateData.password, salt);
    }

    const result = await User.update(id, updateData);
    if (!result) {
      return res.status(404).json({ success: false, message: 'Pengguna tidak ditemukan' });
    }

    const user = await User.findById(id);
    res.json({ success: true, data: user, message: 'Pengguna berhasil diperbarui' });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Terjadi kesalahan server' });
  }
};

// Hapus pengguna (tidak bisa menghapus diri sendiri)
const deleteUser = async (req, res) => {
  try {
    const { id } = req.params;

    // Cegah penghapusan diri sendiri
    if (parseInt(id) === req.user.id) {
      return res.status(400).json({ success: false, message: 'Tidak dapat menghapus akun sendiri' });
    }

    const result = await User.delete(id);
    if (!result) {
      return res.status(404).json({ success: false, message: 'Pengguna tidak ditemukan' });
    }

    res.json({ success: true, message: 'Pengguna berhasil dihapus' });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Terjadi kesalahan server' });
  }
};

module.exports = { getAll, getById, create, update, delete: deleteUser };
