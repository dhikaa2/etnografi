/**
 * Konfigurasi Multer untuk Upload File
 * Mengatur penyimpanan, filter tipe file, dan batas ukuran file
 */

const multer = require('multer');
const path = require('path');
const fs = require('fs');

/**
 * Konfigurasi penyimpanan file (disk storage)
 * File disimpan di direktori 'uploads/' dengan subdirektori sesuai tipe
 * @param {string} subfolder - Subdirektori tujuan (images, videos, documents)
 */
const createStorage = (subfolder) => {
  return multer.diskStorage({
    // Menentukan direktori tujuan penyimpanan file
    destination: (req, file, cb) => {
      const uploadPath = path.join(__dirname, '..', '..', 'uploads', subfolder);

      // Membuat direktori jika belum ada
      if (!fs.existsSync(uploadPath)) {
        fs.mkdirSync(uploadPath, { recursive: true });
      }

      cb(null, uploadPath);
    },

    // Menentukan nama file yang unik untuk menghindari duplikasi
    filename: (req, file, cb) => {
      const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
      const ext = path.extname(file.originalname);
      cb(null, file.fieldname + '-' + uniqueSuffix + ext);
    }
  });
};

/**
 * Filter file gambar
 * Tipe yang diizinkan: jpeg, jpg, png, gif, webp
 */
const imageFilter = (req, file, cb) => {
  const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp'];

  if (allowedTypes.includes(file.mimetype)) {
    cb(null, true); // File diterima
  } else {
    cb(new Error('Tipe file tidak diizinkan. Hanya file gambar (jpeg, jpg, png, gif, webp) yang diperbolehkan'), false);
  }
};

/**
 * Filter file video
 * Tipe yang diizinkan: mp4, avi, mov, mkv
 */
const videoFilter = (req, file, cb) => {
  const allowedTypes = ['video/mp4', 'video/avi', 'video/quicktime', 'video/x-matroska'];

  if (allowedTypes.includes(file.mimetype)) {
    cb(null, true); // File diterima
  } else {
    cb(new Error('Tipe file tidak diizinkan. Hanya file video (mp4, avi, mov, mkv) yang diperbolehkan'), false);
  }
};

/**
 * Filter file PDF
 * Tipe yang diizinkan: pdf
 */
const pdfFilter = (req, file, cb) => {
  if (file.mimetype === 'application/pdf') {
    cb(null, true); // File diterima
  } else {
    cb(new Error('Tipe file tidak diizinkan. Hanya file PDF yang diperbolehkan'), false);
  }
};

// Upload gambar - maksimal 5MB
const uploadImage = multer({
  storage: createStorage('images'),
  fileFilter: imageFilter,
  limits: {
    fileSize: 5 * 1024 * 1024 // Batas ukuran: 5MB
  }
});

// Upload video - maksimal 50MB
const uploadVideo = multer({
  storage: createStorage('videos'),
  fileFilter: videoFilter,
  limits: {
    fileSize: 50 * 1024 * 1024 // Batas ukuran: 50MB
  }
});

// Upload PDF/dokumen - maksimal 10MB
const uploadPdf = multer({
  storage: createStorage('documents'),
  fileFilter: pdfFilter,
  limits: {
    fileSize: 10 * 1024 * 1024 // Batas ukuran: 10MB
  }
});

module.exports = { uploadImage, uploadVideo, uploadPdf };
