/**
 * Konfigurasi Aplikasi Express
 * File utama untuk mengatur middleware, route, dan konfigurasi aplikasi
 */

// Memuat variabel environment dari file .env
require('dotenv').config();

const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const morgan = require('morgan');
const cookieParser = require('cookie-parser');
const xss = require('xss-clean');
const hpp = require('hpp');
const path = require('path');

// Import middleware
const { apiLimiter } = require('./middleware/rateLimiter');
const errorHandler = require('./middleware/errorHandler');

// Import routes
const routes = require('./routes');

// Inisialisasi aplikasi Express
const app = express();

// ============================================
// Middleware Keamanan
// ============================================

// Helmet - Mengatur HTTP security headers
app.use(helmet());

// CORS - Mengizinkan akses dari frontend
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:5173',
  credentials: true // Mengizinkan pengiriman cookie
}));

// Morgan - Logging HTTP request (mode development)
app.use(morgan('dev'));

// ============================================
// Middleware Parsing
// ============================================

// Parse JSON body dengan batas 10MB
app.use(express.json({ limit: '10mb' }));

// Parse URL-encoded body
app.use(express.urlencoded({ extended: true }));

// Parse cookies
app.use(cookieParser());

// ============================================
// Middleware Keamanan Tambahan
// ============================================

// XSS Clean - Mencegah serangan Cross-Site Scripting
app.use(xss());

// HPP - Mencegah HTTP Parameter Pollution
app.use(hpp());

// ============================================
// Rate Limiting
// ============================================

// Membatasi jumlah request ke API
app.use('/api', apiLimiter);

// ============================================
// Static Files
// ============================================

// Menyajikan file statis dari direktori uploads
app.use('/uploads', express.static(path.join(__dirname, '..', 'uploads')));

// ============================================
// Routes
// ============================================

// Route API utama
app.use('/api', routes);

// Route selamat datang (root)
app.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'Selamat datang di API Sistem Informasi Rumah Adat Papua Barat Daya',
    version: '1.0.0'
  });
});

// ============================================
// Error Handler
// ============================================

// Middleware penanganan error global (harus di paling bawah)
app.use(errorHandler);

module.exports = app;
