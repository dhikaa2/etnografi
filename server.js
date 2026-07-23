const express = require('express');
const mysql = require('mysql2/promise');
const cors = require('cors');
const morgan = require('morgan');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(morgan('dev'));
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Database Connection
let pool;
const connectDB = async () => {
  try {
    pool = mysql.createPool({
      host: process.env.DB_HOST || 'localhost',
      user: process.env.DB_USER || 'root',
      password: process.env.DB_PASSWORD || '',
      database: process.env.DB_NAME || 'rumah_adat_papbar',
      waitForConnections: true,
      connectionLimit: 10,
      queueLimit: 0
    });
    // Test connection
    const conn = await pool.getConnection();
    console.log('Database MySQL Terkoneksi dengan Sukses!');
    conn.release();
  } catch (error) {
    console.error('Koneksi Database Gagal! Menggunakan Mock Data karena database belum siap:', error.message);
    pool = null;
  }
};

// Mock Data jika MySQL tidak aktif
const mockData = {
  rumahAdat: [
    {
      id: 1,
      name: "Rumah Mod",
      slug: "rumah-mod",
      cover_image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1200&q=80",
      regency: "Kabupaten Maybrat",
      district: "Ayamaru",
      tribe: "Suku Maybrat",
      history: "Rumah Mod adalah rumah adat tradisional Suku Maybrat yang telah ada sejak ratusan tahun silam. Rumah ini merupakan pusat kehidupan sosial dan budaya masyarakat Maybrat.",
      philosophy: "Rumah Mod memiliki filosofi mendalam yang mencerminkan hubungan manusia dengan alam dan sesama. Bentuk atap yang menjulang tinggi melambangkan penghormatan kepada Sang Creator.",
      architecture: "Struktur persegi panjang dengan atap daun sagu tinggi. Menggunakan sistem panggung rendah.",
      building_materials: "Kayu besi, daun sagu, rotan, bambu.",
      function_desc: "Tempat tinggal keluarga besar, musyawarah adat, dan ritual perkawinan adat.",
      uniqueness: "Dibuat tanpa paku, sepenuhnya menggunakan ikatan tali hutan alami dan rotan.",
      location: "Ayamaru, Kabupaten Maybrat, Papua Barat Daya",
      latitude: -1.3972,
      longitude: 132.1815
    },
    {
      id: 2,
      name: "Rumah Kaki Seribu",
      slug: "rumah-kaki-seribu",
      cover_image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80",
      regency: "Kabupaten Tambrauw",
      district: "Fef",
      tribe: "Suku Arfak",
      history: "Rumah Kaki Seribu (Igkojei) merupakan rumah adat tradisional Suku Arfak. Memiliki ratusan tiang penyangga yang menyerupai kaki seribu.",
      philosophy: "Filosofi tiang penyangga yang banyak menggambarkan kekuatan dalam persatuan warga.",
      architecture: "Rumah panggung tinggi dengan ratusan tiang bulat kecil penyangga di bawah kolong rumah.",
      building_materials: "Kayu bulat hutan, kulit kayu, daun pandan hutan.",
      function_desc: "Tempat tinggal, perlindungan dari musuh/hewan buas, dan musyawarah.",
      uniqueness: "Tiang penyangga kolong berjumlah sangat banyak yang menopang seluruh struktur lantai.",
      location: "Pegunungan Arfak, Kabupaten Tambrauw",
      latitude: -1.135,
      longitude: 133.875
    }
  ],
  tribes: [
    { id: 1, name: "Suku Moi", description: "Suku asli yang mendiami wilayah Kota Sorong." },
    { id: 2, name: "Suku Maybrat", description: "Suku asli wilayah Kabupaten Maybrat." }
  ],
  articles: [
    {
      id: 1,
      title: "Mengenal Tradisi Fani Mol Fali Suku Maybrat",
      slug: "mengenal-tradisi-fani-mol-fali",
      excerpt: "Mengenal sistem pertukaran mas kawin Suku Maybrat.",
      content: "<p>Fani Mol Fali adalah sistem pertukaran mas kawin pusaka kain timur dalam budaya Suku Maybrat.</p>"
    }
  ],
  faqs: [
    { question: "Apa itu Sistem Informasi Rumah Adat?", answer: "Platform digital informasi budaya Papua Barat Daya." }
  ]
};

// API Endpoints
app.get('/api/rumah-adat', async (req, res) => {
  if (pool) {
    try {
      const [rows] = await pool.query(`
        SELECT r.*, reg.name as regency, d.name as district, t.name as tribe 
        FROM rumah_adat r
        LEFT JOIN regencies reg ON r.regency_id = reg.id
        LEFT JOIN districts d ON r.district_id = d.id
        LEFT JOIN tribes t ON r.tribe_id = t.id
      `);
      return res.json({ success: true, data: rows });
    } catch (err) {
      return res.status(500).json({ success: false, message: err.message });
    }
  }
  res.json({ success: true, data: mockData.rumahAdat });
});

app.get('/api/tribes', async (req, res) => {
  if (pool) {
    try {
      const [rows] = await pool.query('SELECT * FROM tribes');
      return res.json({ success: true, data: rows });
    } catch (err) {
      return res.status(500).json({ success: false, message: err.message });
    }
  }
  res.json({ success: true, data: mockData.tribes });
});

app.get('/api/articles', async (req, res) => {
  if (pool) {
    try {
      const [rows] = await pool.query('SELECT * FROM articles WHERE status = "published"');
      return res.json({ success: true, data: rows });
    } catch (err) {
      return res.status(500).json({ success: false, message: err.message });
    }
  }
  res.json({ success: true, data: mockData.articles });
});

app.get('/api/faqs', async (req, res) => {
  if (pool) {
    try {
      const [rows] = await pool.query('SELECT * FROM faqs WHERE is_active = 1');
      return res.json({ success: true, data: rows });
    } catch (err) {
      return res.status(500).json({ success: false, message: err.message });
    }
  }
  res.json({ success: true, data: mockData.faqs });
});

// Post Contact Message
app.post('/api/contacts', async (req, res) => {
  const { name, email, subject, message } = req.body;
  if (!name || !email || !message) {
    return res.status(400).json({ success: false, message: 'Nama, Email, dan Pesan wajib diisi!' });
  }
  if (pool) {
    try {
      await pool.query('INSERT INTO contacts (name, email, subject, message) VALUES (?, ?, ?, ?)', [name, email, subject, message]);
      return res.json({ success: true, message: 'Pesan berhasil dikirim!' });
    } catch (err) {
      return res.status(500).json({ success: false, message: err.message });
    }
  }
  res.json({ success: true, message: 'Pesan berhasil disimpan (Mock Mode)!' });
});

// Single Page Application Fallback
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Start Server
app.listen(PORT, async () => {
  console.log(`Server berjalan di http://localhost:${PORT}`);
  await connectDB();
});
