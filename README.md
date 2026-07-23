# Sistem Informasi Rumah Adat Papua Barat Daya

Aplikasi web full stack untuk menampilkan informasi rumah-rumah adat tradisional dari berbagai suku di wilayah Papua Barat Daya, Kota Sorong. Dibangun dengan React 19, Express.js, dan MySQL.

![Status](https://img.shields.io/badge/Status-Production%20Ready-brightgreen)
![Frontend](https://img.shields.io/badge/Frontend-React%2019-blue)
![Backend](https://img.shields.io/badge/Backend-Express.js-yellow)
![Database](https://img.shields.io/badge/Database-MySQL-orange)

---

## 📋 Daftar Isi

- [Tentang Proyek](#tentang-proyek)
- [Fitur](#fitur)
- [Tech Stack](#tech-stack)
- [Persyaratan Sistem](#persyaratan-sistem)
- [Instalasi](#instalasi)
- [Konfigurasi](#konfigurasi)
- [Menjalankan Aplikasi](#menjalankan-aplikasi)
- [Struktur Proyek](#struktur-proyek)
- [API Documentation](#api-documentation)
- [Deployment](#deployment)
- [Kontribusi](#kontribusi)

---

## 📖 Tentang Proyek

Sistem Informasi Rumah Adat Papua Barat Daya adalah platform digital yang menyediakan informasi lengkap tentang rumah-rumah adat tradisional dari berbagai suku di wilayah Papua Barat Daya. Platform ini bertujuan untuk:

- **Melestarikan** warisan budaya arsitektur tradisional Papua Barat Daya
- **Mengedukasi** masyarakat tentang kekayaan budaya Papua
- **Mendokumentasikan** rumah adat yang mulai langka
- **Mempromosikan** wisata budaya di Papua Barat Daya

### Target Pengguna

| Pengguna | Kebutuhan |
|----------|-----------|
| Masyarakat Umum | Informasi budaya dan edukasi |
| Wisatawan | Peta dan lokasi rumah adat |
| Mahasiswa | Referensi akademis dan penelitian |
| Peneliti | Data arsitektur dan budaya |
| Pemerintah Daerah | Dokumentasi warisan budaya |

---

## ✨ Fitur

### Fitur Publik (User)

- 🏠 **Landing Page** — Hero fullscreen, statistik, konten terbaru
- 🏛️ **Daftar Rumah Adat** — Pencarian, filter, sorting, pagination
- 📄 **Detail Rumah Adat** — Sejarah, filosofi, arsitektur, galeri, video, peta
- 🗺️ **Peta Persebaran** — Peta interaktif Leaflet dengan marker
- 📰 **Artikel Budaya** — Artikel tentang budaya Papua Barat Daya
- 🖼️ **Galeri Foto** — Galeri foto rumah adat
- 🎬 **Galeri Video** — Video dokumentasi
- 📅 **Event Budaya** — Agenda kegiatan budaya
- ❓ **FAQ** — Pertanyaan yang sering diajukan
- 📬 **Kontak** — Formulir kontak
- 🌙 **Dark Mode** — Tema gelap

### Fitur Admin

- 📊 **Dashboard** — Statistik dengan Chart.js
- ✏️ **CRUD Lengkap** — Kelola semua data (rumah adat, artikel, galeri, video, event, dll)
- 👥 **Manajemen Pengguna** — Kelola admin dan editor
- 📤 **Upload File** — Foto, video, PDF
- 📋 **Activity Log** — Log aktivitas admin
- ⚙️ **Pengaturan** — Konfigurasi website

---

## 🛠️ Tech Stack

### Frontend

| Teknologi | Versi | Deskripsi |
|-----------|-------|-----------|
| React | 19 | UI Library |
| Vite | Latest | Build Tool |
| Tailwind CSS | 3 | CSS Framework |
| React Router DOM | 6 | Client-side Routing |
| Axios | Latest | HTTP Client |
| React Hook Form | Latest | Form Management |
| React Icons | Latest | Icon Library |
| Framer Motion | Latest | Animation Library |
| Leaflet | Latest | Interactive Map |
| Chart.js | Latest | Data Visualization |
| SweetAlert2 | Latest | Notification/Dialog |

### Backend

| Teknologi | Deskripsi |
|-----------|-----------|
| Node.js | Runtime |
| Express.js | Web Framework |
| MySQL2 | Database Driver |
| JWT | Authentication |
| bcryptjs | Password Hashing |
| Multer | File Upload |
| Helmet | Security Headers |
| CORS | Cross-Origin |
| Express Validator | Input Validation |
| Express Rate Limit | Rate Limiting |

### Database

| Teknologi | Deskripsi |
|-----------|-----------|
| MySQL 8.0+ | Relational Database |
| 17 Tabel | Schema lengkap |

---

## 💻 Persyaratan Sistem

- **Node.js** v18.0.0 atau lebih baru
- **npm** v9.0.0 atau lebih baru
- **MySQL** v8.0 atau lebih baru
- **Browser** modern (Chrome, Firefox, Edge, Safari)

---

## 🚀 Instalasi

### 1. Clone Repository

```bash
git clone https://github.com/username/rumah-adat-papbar.git
cd rumah-adat-papbar
```

### 2. Setup Database

```bash
# Login ke MySQL
mysql -u root -p

# Import database schema dan seed data
source database.sql
```

Atau menggunakan GUI (phpMyAdmin, MySQL Workbench):
- Buat database baru: `rumah_adat_papbar`
- Import file `database.sql`

### 3. Setup Backend

```bash
cd backend

# Install dependencies
npm install

# Salin file konfigurasi
cp .env.example .env

# Edit file .env sesuai konfigurasi lokal Anda
```

### 4. Setup Frontend

```bash
cd frontend

# Install dependencies
npm install
```

---

## ⚙️ Konfigurasi

### Backend (.env)

```env
# Server
PORT=5000

# Database
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=password_mysql_anda
DB_NAME=rumah_adat_papbar

# JWT
JWT_SECRET=masukkan_secret_key_yang_kuat_di_sini
JWT_EXPIRES_IN=7d

# Upload
UPLOAD_PATH=uploads

# Frontend URL (untuk CORS)
FRONTEND_URL=http://localhost:5173
```

### Konfigurasi Database

Pastikan MySQL sudah berjalan dan sesuaikan `DB_USER`, `DB_PASSWORD` dengan kredensial MySQL Anda.

---

## ▶️ Menjalankan Aplikasi

### Development Mode

Terminal 1 — Backend:
```bash
cd backend
npm run dev
```
Backend akan berjalan di: `http://localhost:5000`

Terminal 2 — Frontend:
```bash
cd frontend
npm run dev
```
Frontend akan berjalan di: `http://localhost:5173`

### Login Admin

Gunakan kredensial default:
- **Username:** admin
- **Password:** admin123

> ⚠️ **PENTING:** Segera ganti password default setelah login pertama kali!

---

## 📁 Struktur Proyek

```
rumah-adat-papbar/
├── database.sql              # Schema database + seed data
├── README.md                 # Dokumentasi proyek
│
├── backend/                  # Express.js REST API
│   ├── .env.example          # Template konfigurasi
│   ├── package.json
│   ├── uploads/              # File upload (foto, video, PDF)
│   └── src/
│       ├── server.js         # Entry point
│       ├── app.js            # Express app setup
│       ├── config/           # Konfigurasi (database, multer)
│       ├── middleware/       # Auth, role, error handler, rate limiter
│       ├── models/           # Database models (CRUD operations)
│       ├── controllers/      # Request handlers
│       ├── routes/           # API routes
│       └── validators/       # Input validation rules
│
└── frontend/                 # React 19 + Vite
    ├── package.json
    ├── vite.config.js
    ├── tailwind.config.js
    ├── index.html
    └── src/
        ├── main.jsx          # Entry point
        ├── App.jsx           # Router setup
        ├── index.css         # Global styles + Tailwind
        ├── context/          # Auth & Theme context
        ├── hooks/            # Custom hooks
        ├── services/         # API service (Axios)
        ├── layouts/          # Main & Admin layouts
        ├── components/       # Reusable components
        └── pages/            # User & Admin pages
            └── admin/        # Admin dashboard pages
```

---

## 📚 API Documentation

### Base URL

```
http://localhost:5000/api
```

### Authentication

```
POST /api/auth/login          # Login
POST /api/auth/register       # Register (admin only)
GET  /api/auth/me             # Get current user
```

### Rumah Adat

```
GET    /api/rumah-adat                # Daftar semua (pagination, filter, search)
GET    /api/rumah-adat/featured       # Rumah adat unggulan
GET    /api/rumah-adat/:slug          # Detail rumah adat
POST   /api/rumah-adat               # Tambah (admin)
PUT    /api/rumah-adat/:id            # Update (admin)
DELETE /api/rumah-adat/:id            # Hapus (admin)
```

Query parameters untuk GET /api/rumah-adat:
- `page` — Nomor halaman (default: 1)
- `limit` — Jumlah per halaman (default: 12)
- `search` — Kata kunci pencarian
- `regency_id` — Filter kabupaten
- `district_id` — Filter distrik
- `tribe_id` — Filter suku
- `sort` — Sorting (name_asc, name_desc, newest, oldest, most_viewed)
- `status` — Filter status (published, draft)

### Artikel

```
GET    /api/articles                  # Daftar artikel
GET    /api/articles/latest           # Artikel terbaru
GET    /api/articles/:slug            # Detail artikel
POST   /api/articles                  # Tambah (admin)
PUT    /api/articles/:id              # Update (admin)
DELETE /api/articles/:id              # Hapus (admin)
```

### Galeri

```
GET    /api/gallery                   # Semua foto
GET    /api/gallery/featured          # Foto unggulan
GET    /api/gallery/rumah-adat/:id    # Foto per rumah adat
POST   /api/gallery                   # Upload (admin)
DELETE /api/gallery/:id               # Hapus (admin)
```

### Video

```
GET    /api/videos                    # Semua video
GET    /api/videos/rumah-adat/:id     # Video per rumah adat
POST   /api/videos                    # Tambah (admin)
DELETE /api/videos/:id                # Hapus (admin)
```

### Event

```
GET    /api/events                    # Semua event
GET    /api/events/upcoming           # Event mendatang
GET    /api/events/:slug              # Detail event
POST   /api/events                    # Tambah (admin)
PUT    /api/events/:id                # Update (admin)
DELETE /api/events/:id                # Hapus (admin)
```

### Referensi Data

```
GET    /api/regencies                 # Kabupaten
GET    /api/districts                 # Distrik
GET    /api/districts/regency/:id     # Distrik per kabupaten
GET    /api/tribes                    # Suku
GET    /api/categories                # Kategori artikel
GET    /api/faqs/active               # FAQ aktif
GET    /api/settings                  # Pengaturan website
GET    /api/dashboard/stats           # Statistik
```

### Kontak & Komentar

```
POST   /api/contacts                  # Kirim pesan
POST   /api/comments                  # Kirim komentar
```

### Upload (Admin)

```
POST   /api/upload/image              # Upload gambar
POST   /api/upload/video              # Upload video
POST   /api/upload/pdf                # Upload PDF
```

### Response Format

Semua response menggunakan format JSON:

```json
{
  "success": true,
  "data": { ... },
  "message": "Pesan sukses/error",
  "pagination": {
    "page": 1,
    "limit": 12,
    "total": 50,
    "totalPages": 5
  }
}
```

---

## 🌐 Deployment

### Production Build

Frontend:
```bash
cd frontend
npm run build
```
File build akan tersedia di folder `frontend/dist/`

### Deploy ke Server

1. **Setup Server**: Siapkan VPS dengan Node.js dan MySQL
2. **Upload Files**: Upload seluruh proyek ke server
3. **Setup Database**: Import `database.sql` ke MySQL server
4. **Konfigurasi**: Sesuaikan file `.env` dengan konfigurasi server
5. **Install Dependencies**: Jalankan `npm install` di backend dan frontend
6. **Build Frontend**: `npm run build` di frontend
7. **Jalankan Backend**: Gunakan PM2 untuk menjalankan backend
   ```bash
   npm install -g pm2
   cd backend
   pm2 start src/server.js --name rumah-adat-api
   ```
8. **Setup Nginx**: Konfigurasi Nginx sebagai reverse proxy
   ```nginx
   server {
       listen 80;
       server_name yourdomain.com;

       # Frontend (static files)
       location / {
           root /path/to/frontend/dist;
           try_files $uri $uri/ /index.html;
       }

       # Backend API
       location /api {
           proxy_pass http://localhost:5000;
           proxy_http_version 1.1;
           proxy_set_header Upgrade $http_upgrade;
           proxy_set_header Connection 'upgrade';
           proxy_set_header Host $host;
           proxy_cache_bypass $http_upgrade;
       }

       # Uploads
       location /uploads {
           alias /path/to/backend/uploads;
       }
   }
   ```

---

## 🤝 Kontribusi

Kontribusi sangat diterima! Silakan:

1. Fork repository ini
2. Buat branch fitur baru (`git checkout -b fitur-baru`)
3. Commit perubahan (`git commit -m 'Menambahkan fitur baru'`)
4. Push ke branch (`git push origin fitur-baru`)
5. Buat Pull Request

---

## 📄 Lisensi

Proyek ini dibuat untuk keperluan akademis.

---

## 👥 Tim Pengembang

- **Sistem Informasi Rumah Adat Papua Barat Daya**
- Kota Sorong, Papua Barat Daya, Indonesia

---

<p align="center">
  <strong>🏠 Melestarikan Warisan Arsitektur Tradisional Papua Barat Daya 🏠</strong>
</p>
