// Controller untuk autentikasi pengguna
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

// Login pengguna
const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findByEmail(email);
    if (!user) {
      return res.status(401).json({ success: false, message: 'Email atau password salah' });
    }
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ success: false, message: 'Email atau password salah' });
    }
    const token = jwt.sign({ id: user.id, role: user.role }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN });
    res.cookie('token', token, { httpOnly: true, secure: process.env.NODE_ENV === 'production', maxAge: 7 * 24 * 60 * 60 * 1000 });
    const { password: _, ...userData } = user;
    res.json({ success: true, data: { token, user: userData }, message: 'Login berhasil' });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Terjadi kesalahan server' });
  }
};

// Register pengguna baru (hanya admin)
const register = async (req, res) => {
  try {
    const { name, username, email, password, role_id } = req.body;
    const existingEmail = await User.findByEmail(email);
    if (existingEmail) return res.status(400).json({ success: false, message: 'Email sudah terdaftar' });
    const existingUsername = await User.findByUsername(username);
    if (existingUsername) return res.status(400).json({ success: false, message: 'Username sudah digunakan' });
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);
    const userId = await User.create({ name, username, email, password: hashedPassword, role_id: role_id || 2 });
    const user = await User.findById(userId);
    res.status(201).json({ success: true, data: user, message: 'Pengguna berhasil didaftarkan' });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Terjadi kesalahan server' });
  }
};

// Get profil pengguna yang login
const getMe = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    res.json({ success: true, data: user });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Terjadi kesalahan server' });
  }
};

// Logout
const logout = async (req, res) => {
  res.cookie('token', 'none', { httpOnly: true, expires: new Date(Date.now() + 5 * 1000) });
  res.json({ success: true, message: 'Logout berhasil' });
};

module.exports = { login, register, getMe, logout };
