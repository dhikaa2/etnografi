/**
 * Konfigurasi Koneksi Database MySQL
 * Menggunakan mysql2/promise untuk koneksi berbasis promise
 * Connection pool digunakan untuk efisiensi koneksi database
 */

const mysql = require('mysql2/promise');

// Membuat connection pool untuk koneksi database
const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',       // Host database
  user: process.env.DB_USER || 'root',             // Username database
  password: process.env.DB_PASSWORD || '',          // Password database
  database: process.env.DB_NAME || 'rumah_adat_papbar', // Nama database
  waitForConnections: true,                         // Menunggu koneksi jika pool penuh
  connectionLimit: 10,                              // Batas maksimal koneksi dalam pool
  queueLimit: 0                                     // Batas antrian (0 = tidak terbatas)
});

// Menguji koneksi database saat pertama kali dijalankan
pool.getConnection()
  .then((connection) => {
    console.log('✅ Koneksi database berhasil');
    connection.release(); // Melepaskan koneksi kembali ke pool
  })
  .catch((err) => {
    console.error('❌ Gagal terhubung ke database:', err.message);
  });

module.exports = pool;
