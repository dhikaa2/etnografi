/**
 * Server Entry Point
 * Menjalankan server Express pada port yang ditentukan
 */

const app = require('./app');

// Menentukan port dari environment variable atau default 5000
const PORT = process.env.PORT || 5000;

// Menjalankan server
app.listen(PORT, () => {
  console.log(`🚀 Server berjalan di port ${PORT}`);
  console.log(`📡 API tersedia di http://localhost:${PORT}/api`);
  console.log(`🌐 Environment: ${process.env.NODE_ENV || 'development'}`);
});
