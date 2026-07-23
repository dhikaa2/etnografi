-- ============================================================
-- Sistem Informasi Rumah Adat Papua Barat Daya
-- Database Schema + Seed Data
-- MySQL 8.0+
-- ============================================================

-- Buat database
CREATE DATABASE IF NOT EXISTS rumah_adat_papbar CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE rumah_adat_papbar;

-- ============================================================
-- TABEL: roles
-- ============================================================
CREATE TABLE roles (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(50) NOT NULL UNIQUE,
  description TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- ============================================================
-- TABEL: users
-- ============================================================
CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  role_id INT NOT NULL DEFAULT 3,
  username VARCHAR(50) NOT NULL UNIQUE,
  email VARCHAR(100) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  full_name VARCHAR(100) NOT NULL,
  avatar VARCHAR(255) DEFAULT NULL,
  is_active TINYINT(1) DEFAULT 1,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (role_id) REFERENCES roles(id) ON DELETE RESTRICT
) ENGINE=InnoDB;

-- ============================================================
-- TABEL: regencies (kabupaten)
-- ============================================================
CREATE TABLE regencies (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  description TEXT,
  image VARCHAR(255) DEFAULT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- ============================================================
-- TABEL: districts (distrik)
-- ============================================================
CREATE TABLE districts (
  id INT AUTO_INCREMENT PRIMARY KEY,
  regency_id INT NOT NULL,
  name VARCHAR(100) NOT NULL,
  description TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (regency_id) REFERENCES regencies(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- ============================================================
-- TABEL: tribes (suku)
-- ============================================================
CREATE TABLE tribes (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  description TEXT,
  image VARCHAR(255) DEFAULT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- ============================================================
-- TABEL: rumah_adat
-- ============================================================
CREATE TABLE rumah_adat (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(200) NOT NULL,
  slug VARCHAR(200) NOT NULL UNIQUE,
  cover_image VARCHAR(255) DEFAULT NULL,
  regency_id INT DEFAULT NULL,
  district_id INT DEFAULT NULL,
  tribe_id INT DEFAULT NULL,
  history TEXT,
  philosophy TEXT,
  architecture TEXT,
  building_materials TEXT,
  function_desc TEXT,
  uniqueness TEXT,
  location VARCHAR(255),
  latitude DECIMAL(10,8) DEFAULT NULL,
  longitude DECIMAL(11,8) DEFAULT NULL,
  google_maps_url VARCHAR(500) DEFAULT NULL,
  is_featured TINYINT(1) DEFAULT 0,
  status ENUM('published','draft') DEFAULT 'published',
  views INT DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (regency_id) REFERENCES regencies(id) ON DELETE SET NULL,
  FOREIGN KEY (district_id) REFERENCES districts(id) ON DELETE SET NULL,
  FOREIGN KEY (tribe_id) REFERENCES tribes(id) ON DELETE SET NULL,
  INDEX idx_slug (slug),
  INDEX idx_status (status),
  INDEX idx_featured (is_featured)
) ENGINE=InnoDB;

-- ============================================================
-- TABEL: gallery
-- ============================================================
CREATE TABLE gallery (
  id INT AUTO_INCREMENT PRIMARY KEY,
  rumah_adat_id INT DEFAULT NULL,
  image VARCHAR(255) NOT NULL,
  caption VARCHAR(255) DEFAULT NULL,
  is_featured TINYINT(1) DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (rumah_adat_id) REFERENCES rumah_adat(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- ============================================================
-- TABEL: videos
-- ============================================================
CREATE TABLE videos (
  id INT AUTO_INCREMENT PRIMARY KEY,
  rumah_adat_id INT DEFAULT NULL,
  title VARCHAR(200) NOT NULL,
  url VARCHAR(500) NOT NULL,
  thumbnail VARCHAR(255) DEFAULT NULL,
  description TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (rumah_adat_id) REFERENCES rumah_adat(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- ============================================================
-- TABEL: categories (kategori artikel)
-- ============================================================
CREATE TABLE categories (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  slug VARCHAR(100) NOT NULL UNIQUE,
  description TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- ============================================================
-- TABEL: articles
-- ============================================================
CREATE TABLE articles (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT DEFAULT NULL,
  category_id INT DEFAULT NULL,
  title VARCHAR(200) NOT NULL,
  slug VARCHAR(200) NOT NULL UNIQUE,
  content LONGTEXT,
  cover_image VARCHAR(255) DEFAULT NULL,
  excerpt TEXT,
  status ENUM('published','draft') DEFAULT 'draft',
  views INT DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL,
  FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE SET NULL,
  INDEX idx_slug (slug),
  INDEX idx_status (status)
) ENGINE=InnoDB;

-- ============================================================
-- TABEL: events
-- ============================================================
CREATE TABLE events (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(200) NOT NULL,
  slug VARCHAR(200) NOT NULL UNIQUE,
  description LONGTEXT,
  cover_image VARCHAR(255) DEFAULT NULL,
  location VARCHAR(255),
  start_date DATE DEFAULT NULL,
  end_date DATE DEFAULT NULL,
  status ENUM('upcoming','ongoing','completed') DEFAULT 'upcoming',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_slug (slug),
  INDEX idx_status (status)
) ENGINE=InnoDB;

-- ============================================================
-- TABEL: contacts (pesan dari pengunjung)
-- ============================================================
CREATE TABLE contacts (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(100) NOT NULL,
  subject VARCHAR(200) DEFAULT NULL,
  message TEXT NOT NULL,
  is_read TINYINT(1) DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- ============================================================
-- TABEL: comments (komentar artikel)
-- ============================================================
CREATE TABLE comments (
  id INT AUTO_INCREMENT PRIMARY KEY,
  article_id INT NOT NULL,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(100) DEFAULT NULL,
  content TEXT NOT NULL,
  is_approved TINYINT(1) DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (article_id) REFERENCES articles(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- ============================================================
-- TABEL: references (referensi rumah adat)
-- ============================================================
CREATE TABLE `references` (
  id INT AUTO_INCREMENT PRIMARY KEY,
  rumah_adat_id INT DEFAULT NULL,
  title VARCHAR(200) NOT NULL,
  author VARCHAR(100) DEFAULT NULL,
  year INT DEFAULT NULL,
  url VARCHAR(500) DEFAULT NULL,
  type ENUM('book','journal','website','other') DEFAULT 'other',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (rumah_adat_id) REFERENCES rumah_adat(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- ============================================================
-- TABEL: activity_logs
-- ============================================================
CREATE TABLE activity_logs (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT DEFAULT NULL,
  action VARCHAR(100) NOT NULL,
  description TEXT,
  ip_address VARCHAR(45) DEFAULT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL,
  INDEX idx_user (user_id),
  INDEX idx_action (action)
) ENGINE=InnoDB;

-- ============================================================
-- TABEL: settings (pengaturan website)
-- ============================================================
CREATE TABLE settings (
  id INT AUTO_INCREMENT PRIMARY KEY,
  setting_key VARCHAR(100) NOT NULL UNIQUE,
  setting_value TEXT DEFAULT NULL,
  description VARCHAR(255) DEFAULT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- ============================================================
-- TABEL: faqs
-- ============================================================
CREATE TABLE faqs (
  id INT AUTO_INCREMENT PRIMARY KEY,
  question TEXT NOT NULL,
  answer TEXT NOT NULL,
  sort_order INT DEFAULT 0,
  is_active TINYINT(1) DEFAULT 1,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- ============================================================
-- SEED DATA
-- ============================================================

-- Roles
INSERT INTO roles (name, description) VALUES
('admin', 'Administrator dengan akses penuh'),
('editor', 'Editor yang dapat mengelola konten'),
('visitor', 'Pengunjung biasa');

-- Users (password: admin123 - bcrypt hash)
INSERT INTO users (role_id, username, email, password, full_name, is_active) VALUES
(1, 'admin', 'admin@rumahadatpapbar.id', '$2b$10$8K1p/a0dL1Zqz8yHtM2sXOGOqV8WzDqC6kN7dF2bN8jL4sT1E4W4e', 'Administrator', 1),
(2, 'editor', 'editor@rumahadatpapbar.id', '$2b$10$8K1p/a0dL1Zqz8yHtM2sXOGOqV8WzDqC6kN7dF2bN8jL4sT1E4W4e', 'Editor Konten', 1);

-- Kabupaten (Regencies) di Papua Barat Daya
INSERT INTO regencies (name, description) VALUES
('Kota Sorong', 'Kota terbesar di Papua Barat Daya, pusat perdagangan dan industri di kawasan Kepala Burung Papua.'),
('Kabupaten Sorong', 'Kabupaten yang mengelilingi Kota Sorong, memiliki kekayaan alam dan budaya yang beragam.'),
('Kabupaten Sorong Selatan', 'Kabupaten di bagian selatan wilayah Sorong, dikenal dengan keindahan alam dan budaya Suku Tehit.'),
('Kabupaten Raja Ampat', 'Kabupaten kepulauan yang terkenal dengan keindahan bawah laut kelas dunia.'),
('Kabupaten Tambrauw', 'Kabupaten pegunungan dengan hutan tropis dan keanekaragaman hayati tinggi.'),
('Kabupaten Maybrat', 'Kabupaten yang dihuni mayoritas Suku Maybrat, dikenal dengan tradisi Fani Mol Fali.');

-- Distrik (Districts)
INSERT INTO districts (regency_id, name, description) VALUES
(1, 'Sorong Kota', 'Distrik pusat Kota Sorong'),
(1, 'Sorong Utara', 'Distrik di bagian utara Kota Sorong'),
(1, 'Sorong Timur', 'Distrik di bagian timur Kota Sorong'),
(1, 'Sorong Barat', 'Distrik di bagian barat Kota Sorong'),
(1, 'Sorong Kepulauan', 'Distrik kepulauan di Kota Sorong'),
(2, 'Aimas', 'Distrik di Kabupaten Sorong'),
(2, 'Salawati', 'Distrik di Kabupaten Sorong'),
(2, 'Makbon', 'Distrik di Kabupaten Sorong'),
(3, 'Teminabuan', 'Ibukota Kabupaten Sorong Selatan'),
(3, 'Moswaren', 'Distrik di Kabupaten Sorong Selatan'),
(4, 'Waisai', 'Ibukota Kabupaten Raja Ampat'),
(4, 'Waigeo Selatan', 'Distrik di Kabupaten Raja Ampat'),
(5, 'Fef', 'Ibukota Kabupaten Tambrauw'),
(5, 'Miyah', 'Distrik di Kabupaten Tambrauw'),
(6, 'Kumurkek', 'Ibukota Kabupaten Maybrat'),
(6, 'Ayamaru', 'Distrik di Kabupaten Maybrat');

-- Suku (Tribes) di Papua Barat Daya
INSERT INTO tribes (name, description) VALUES
('Suku Moi', 'Suku asli yang mendiami wilayah Kota Sorong dan sekitarnya. Dikenal dengan tradisi kepemilikan tanah adat yang kuat dan upacara-upacara adat yang masih dilestarikan.'),
('Suku Maybrat', 'Suku yang mendiami wilayah Kabupaten Maybrat. Dikenal dengan tradisi Fani Mol Fali (sistem pertukaran mas kawin) dan rumah adat Mod.'),
('Suku Tehit', 'Suku yang mendiami wilayah Sorong Selatan dan sekitarnya. Memiliki tradisi dan kebudayaan yang khas dalam hal arsitektur dan sistem sosial.'),
('Suku Arfak', 'Suku pegunungan yang mendiami kawasan Pegunungan Arfak. Terkenal dengan Rumah Kaki Seribu (Igkojei/Mod Aki Aksa) yang ikonik.'),
('Suku Maya', 'Suku pesisir yang mendiami wilayah Kepulauan Raja Ampat. Dikenal sebagai pelaut ulung dengan budaya maritim yang kuat.'),
('Suku Abun', 'Suku yang mendiami wilayah Kabupaten Tambrauw. Memiliki tradisi dan kebudayaan yang dipengaruhi lingkungan hutan dan pegunungan.'),
('Suku Biak', 'Suku perantau dari Pulau Biak yang banyak bermukim di Kota Sorong. Dikenal dengan seni ukir dan budaya maritim.'),
('Suku Matbat', 'Suku yang mendiami wilayah Kabupaten Misool bagian Raja Ampat. Memiliki tradisi unik terkait rumah adat dan pemanfaatan sumber daya laut.');

-- Rumah Adat Papua Barat Daya
INSERT INTO rumah_adat (name, slug, regency_id, district_id, tribe_id, history, philosophy, architecture, building_materials, function_desc, uniqueness, location, latitude, longitude, google_maps_url, is_featured, status) VALUES
(
  'Rumah Mod',
  'rumah-mod',
  6, 16, 2,
  'Rumah Mod adalah rumah adat tradisional Suku Maybrat yang telah ada sejak ratusan tahun silam. Rumah ini merupakan pusat kehidupan sosial dan budaya masyarakat Maybrat. Keberadaan Rumah Mod sangat erat kaitannya dengan sistem adat Fani Mol Fali, yaitu sistem pertukaran dan mas kawin dalam tradisi Maybrat.',
  'Rumah Mod memiliki filosofi mendalam yang mencerminkan hubungan manusia dengan alam dan sesama. Bentuk atap yang menjulang tinggi melambangkan penghormatan kepada Sang Pencipta, sementara tiang-tiang penyangga melambangkan kekuatan dan persatuan keluarga. Setiap elemen bangunan memiliki makna spiritual yang menghubungkan dunia fisik dengan dunia spiritual.',
  'Rumah Mod memiliki struktur berbentuk persegi panjang dengan atap tinggi berbahan daun sagu atau rumbia. Konstruksi rumah menggunakan sistem panggung rendah yang melindungi dari kelembaban tanah. Bagian dalam rumah terbagi menjadi beberapa ruangan yang memiliki fungsi berbeda, termasuk ruang utama untuk berkumpul dan ruang-ruang khusus untuk keluarga.',
  'Kayu lokal (kayu besi, kayu matoa), daun sagu, rotan, tali hutan, kulit kayu, bambu, dan batu alam. Semua material diambil dari hutan sekitar dengan memperhatikan kearifan lokal dalam menjaga kelestarian alam.',
  'Rumah Mod berfungsi sebagai tempat tinggal keluarga besar, tempat musyawarah adat, tempat pelaksanaan upacara adat seperti Fani Mol Fali, tempat penyimpanan benda-benda pusaka, dan sebagai simbol status sosial dalam masyarakat Maybrat.',
  'Keunikan Rumah Mod terletak pada arsitekturnya yang menggunakan teknik konstruksi tanpa paku, seluruhnya menggunakan ikatan rotan dan tali hutan. Setiap rumah dibangun secara gotong royong oleh seluruh anggota marga dengan ritual khusus yang melibatkan doa dan sesaji.',
  'Ayamaru, Kabupaten Maybrat, Papua Barat Daya',
  -1.39720000, 132.18150000,
  'https://maps.google.com/?q=-1.3972,132.1815',
  1, 'published'
),
(
  'Rumah Kaki Seribu (Igkojei)',
  'rumah-kaki-seribu',
  5, 14, 4,
  'Rumah Kaki Seribu atau yang dalam bahasa Suku Arfak disebut Igkojei atau Mod Aki Aksa merupakan rumah adat tradisional Suku Arfak. Rumah ini telah menjadi ikon budaya Papua dan dikenal luas karena arsitekturnya yang unik dengan tiang-tiang penyangga yang sangat banyak, menyerupai kaki seribu.',
  'Filosofi Rumah Kaki Seribu menggambarkan pandangan hidup Suku Arfak tentang kekuatan dalam persatuan. Setiap tiang penyangga melambangkan anggota keluarga atau marga yang saling menopang. Semakin banyak tiang, semakin kuat rumah tersebut, mencerminkan kekuatan persatuan masyarakat Arfak.',
  'Rumah ini memiliki bentuk panggung tinggi yang didukung oleh puluhan hingga ratusan tiang kayu bulat. Ketinggian lantai rumah bisa mencapai 2-3 meter dari permukaan tanah. Atap berbentuk kerucut atau limasan dari anyaman daun pandan atau sagu. Dinding terbuat dari kulit kayu yang dianyam rapat.',
  'Kayu lokal dari hutan pegunungan, daun pandan hutan, kulit kayu, rotan, tali ijuk, dan bambu. Material dipilih berdasarkan ketahanan terhadap cuaca pegunungan yang dingin dan lembab.',
  'Selain sebagai tempat tinggal, Rumah Kaki Seribu berfungsi sebagai tempat perlindungan dari binatang buas dan musuh, tempat penyimpanan makanan, tempat musyawarah adat, dan sebagai identitas budaya Suku Arfak.',
  'Jumlah tiang penyangga yang sangat banyak (bisa mencapai ratusan) menjadikan rumah ini unik di antara rumah adat lainnya di Indonesia. Konstruksinya tanpa paku dan disesuaikan dengan topografi pegunungan yang curam.',
  'Pegunungan Arfak, Kabupaten Tambrauw, Papua Barat Daya',
  -1.13500000, 133.87500000,
  'https://maps.google.com/?q=-1.135,133.875',
  1, 'published'
),
(
  'Rumah Ebei',
  'rumah-ebei',
  1, 1, 1,
  'Rumah Ebei adalah rumah adat tradisional Suku Moi yang merupakan penduduk asli wilayah Kota Sorong dan sekitarnya. Rumah ini telah menjadi bagian penting dari kebudayaan Suku Moi selama berabad-abad dan masih dilestarikan hingga kini.',
  'Rumah Ebei melambangkan kesederhanaan dan keharmonisan hidup Suku Moi dengan alam. Bentuk rumah yang rendah dan menyatu dengan alam menunjukkan filosofi hidup yang menghormati bumi sebagai ibu yang memberi kehidupan.',
  'Rumah Ebei memiliki struktur panggung rendah dengan lantai yang ditinggikan sedikit dari permukaan tanah. Atap berbentuk pelana yang menurun ke dua sisi, terbuat dari daun sagu yang dianyam rapi. Dinding terbuat dari pelepah sagu atau kulit kayu.',
  'Kayu lokal, daun sagu, pelepah sagu, rotan, tali kulit kayu, dan bambu. Material sepenuhnya berasal dari hutan dan kebun di sekitar pemukiman.',
  'Rumah Ebei berfungsi sebagai tempat tinggal keluarga, tempat penyimpanan hasil kebun dan hutan, serta tempat pelaksanaan ritual adat Suku Moi. Ruang dalam rumah biasanya terbagi menjadi area tidur dan area berkumpul.',
  'Keunikan Rumah Ebei terletak pada kemampuan adaptasinya terhadap lingkungan pesisir dan dataran rendah. Konstruksinya dirancang untuk sirkulasi udara yang baik di iklim tropis yang panas dan lembab.',
  'Kota Sorong, Papua Barat Daya',
  -0.87833000, 131.28700000,
  'https://maps.google.com/?q=-0.87833,131.287',
  1, 'published'
),
(
  'Rumah Kayu Maya',
  'rumah-kayu-maya',
  4, 11, 5,
  'Rumah Kayu Maya adalah rumah adat tradisional Suku Maya yang mendiami wilayah Kepulauan Raja Ampat. Rumah ini mencerminkan budaya maritim Suku Maya yang sangat bergantung pada laut untuk kehidupan sehari-hari.',
  'Filosofi Rumah Kayu Maya berkaitan erat dengan kehidupan bahari. Rumah yang dibangun di atas air atau di tepi pantai melambangkan hubungan erat masyarakat Maya dengan laut sebagai sumber kehidupan dan identitas budaya mereka.',
  'Rumah ini dibangun dengan struktur panggung di atas air menggunakan tiang-tiang kayu yang ditancapkan ke dasar laut. Lantai terbuat dari papan kayu, atap dari daun sagu, dan dinding dari anyaman bambu atau papan kayu. Biasanya dilengkapi dermaga kecil untuk menambatkan perahu.',
  'Kayu bakau, kayu besi, papan kayu, daun sagu, bambu, rotan, dan tali nilon modern. Material kayu dipilih yang tahan terhadap air laut dan kondisi maritim.',
  'Selain tempat tinggal, Rumah Kayu Maya berfungsi sebagai tempat penyimpanan peralatan nelayan, tempat pengeringan ikan, dan sebagai pusat kegiatan sosial masyarakat pesisir.',
  'Rumah ini unik karena dibangun di atas air dengan teknik konstruksi yang menyesuaikan pasang surut laut. Desainnya memungkinkan sirkulasi air di bawah rumah dan memberikan akses langsung ke laut.',
  'Waisai, Kabupaten Raja Ampat, Papua Barat Daya',
  -0.23350000, 130.80750000,
  'https://maps.google.com/?q=-0.2335,130.8075',
  1, 'published'
),
(
  'Rumah Adat Tehit',
  'rumah-adat-tehit',
  3, 9, 3,
  'Rumah Adat Tehit merupakan rumah tradisional Suku Tehit yang mendiami wilayah Kabupaten Sorong Selatan. Rumah ini merupakan warisan budaya yang telah diwariskan turun-temurun dan memiliki nilai sejarah yang tinggi bagi masyarakat Tehit.',
  'Rumah Adat Tehit melambangkan kebersamaan dan gotong royong dalam masyarakat Tehit. Setiap bagian rumah memiliki makna simbolis yang berkaitan dengan nilai-nilai kehidupan bermasyarakat dan hubungan spiritual dengan leluhur.',
  'Struktur rumah berbentuk persegi panjang dengan atap pelana yang tinggi. Konstruksi panggung sedang dengan lantai yang ditinggikan sekitar satu meter dari tanah. Terdapat tangga masuk di bagian depan dan teras untuk menerima tamu.',
  'Kayu lokal berkualitas tinggi, daun rumbia, rotan, tali hutan, bambu, dan kulit kayu. Pemilihan kayu dilakukan dengan ritual khusus untuk memastikan ketahanan bangunan.',
  'Rumah ini berfungsi sebagai tempat tinggal, tempat musyawarah adat, tempat pelaksanaan upacara adat, dan tempat penyimpanan benda-benda pusaka keluarga.',
  'Keunikan utama adalah teknik konstruksi tahan gempa tradisional yang menggunakan sambungan fleksibel dari rotan dan tali hutan, memungkinkan rumah bergerak mengikuti getaran tanpa roboh.',
  'Teminabuan, Kabupaten Sorong Selatan, Papua Barat Daya',
  -1.44570000, 132.01870000,
  'https://maps.google.com/?q=-1.4457,132.0187',
  1, 'published'
),
(
  'Rumah Adat Abun',
  'rumah-adat-abun',
  5, 13, 6,
  'Rumah Adat Abun adalah rumah tradisional Suku Abun yang mendiami wilayah Kabupaten Tambrauw. Rumah ini dibangun di kawasan hutan dan pegunungan, mencerminkan gaya hidup masyarakat Abun yang masih sangat dekat dengan alam.',
  'Filosofi Rumah Adat Abun mencerminkan prinsip keseimbangan antara manusia dan alam. Konstruksi yang menggunakan material alam sepenuhnya menunjukkan rasa hormat masyarakat Abun terhadap hutan sebagai sumber kehidupan.',
  'Rumah ini memiliki struktur panggung tinggi untuk melindungi dari binatang buas dan banjir. Atap tinggi berbentuk limas dari daun pandan hutan. Dinding terbuat dari kulit kayu yang dianyam. Terdapat satu pintu masuk utama dan ventilasi alami melalui celah-celah dinding.',
  'Kayu hutan, daun pandan hutan, kulit kayu, rotan, tali hutan, dan bambu. Semua material diambil dari hutan sekitar dengan teknik tradisional.',
  'Berfungsi sebagai tempat tinggal keluarga, tempat perlindungan, tempat penyimpanan hasil hutan dan kebun, serta sebagai tempat pelaksanaan ritual adat.',
  'Rumah ini unik karena desainnya yang sangat adaptif terhadap lingkungan hutan pegunungan. Sistem ventilasi alaminya menjaga suhu rumah tetap nyaman di cuaca pegunungan yang dingin.',
  'Fef, Kabupaten Tambrauw, Papua Barat Daya',
  -0.87530000, 132.51670000,
  'https://maps.google.com/?q=-0.8753,132.5167',
  0, 'published'
);

-- Kategori Artikel
INSERT INTO categories (name, slug, description) VALUES
('Budaya', 'budaya', 'Artikel tentang budaya dan tradisi Papua Barat Daya'),
('Sejarah', 'sejarah', 'Artikel tentang sejarah dan peradaban Papua Barat Daya'),
('Arsitektur', 'arsitektur', 'Artikel tentang arsitektur tradisional Papua Barat Daya'),
('Pariwisata', 'pariwisata', 'Artikel tentang destinasi wisata budaya Papua Barat Daya'),
('Kuliner', 'kuliner', 'Artikel tentang kuliner tradisional Papua Barat Daya');

-- Artikel
INSERT INTO articles (user_id, category_id, title, slug, content, excerpt, status, views) VALUES
(1, 1, 'Mengenal Tradisi Fani Mol Fali Suku Maybrat', 'mengenal-tradisi-fani-mol-fali',
'<p>Fani Mol Fali adalah sistem tradisional pertukaran mas kawin dalam masyarakat Suku Maybrat di Papua Barat Daya. Tradisi ini telah berlangsung selama berabad-abad dan menjadi salah satu pilar penting dalam kehidupan sosial budaya masyarakat Maybrat.</p><p>Dalam tradisi Fani Mol Fali, mas kawin tidak hanya berupa materi, tetapi juga mencakup nilai-nilai spiritual dan sosial yang mendalam. Proses pertukaran melibatkan seluruh anggota keluarga besar dan marga, menjadikannya sebagai sarana mempererat hubungan antar keluarga dan marga.</p><p>Tradisi ini masih dipertahankan hingga saat ini, meskipun mengalami beberapa penyesuaian dengan perkembangan zaman. Masyarakat Maybrat percaya bahwa Fani Mol Fali adalah warisan leluhur yang harus dijaga dan dilestarikan untuk generasi mendatang.</p>',
'Mengenal lebih dekat tradisi Fani Mol Fali, sistem pertukaran mas kawin dalam masyarakat Suku Maybrat di Papua Barat Daya.',
'published', 150),

(1, 2, 'Sejarah Kota Sorong: Dari Kampung Nelayan Menjadi Kota Modern', 'sejarah-kota-sorong',
'<p>Kota Sorong, yang kini menjadi kota terbesar di Papua Barat Daya, memiliki sejarah panjang yang bermula dari sebuah kampung nelayan kecil. Nama "Sorong" sendiri berasal dari kata "Soren" dalam bahasa Suku Moi yang berarti "laut yang dalam dan bergelombang".</p><p>Pada masa kolonial Belanda, Sorong mulai berkembang sebagai pusat perdagangan kopra dan hasil hutan. Penemuan minyak bumi oleh NNGPM (Nederlandsche Nieuw Guinea Petroleum Maatschappij) pada tahun 1935 menjadi titik balik perkembangan Kota Sorong.</p><p>Pasca kemerdekaan Indonesia dan integrasi Papua, Kota Sorong terus berkembang menjadi pusat ekonomi dan perdagangan di wilayah Papua bagian barat. Pada tahun 2003, Sorong resmi menjadi kota otonom yang terpisah dari Kabupaten Sorong.</p>',
'Perjalanan sejarah Kota Sorong dari kampung nelayan kecil hingga menjadi kota modern di Papua Barat Daya.',
'published', 230),

(1, 3, 'Arsitektur Rumah Kaki Seribu: Keajaiban Konstruksi Tanpa Paku', 'arsitektur-rumah-kaki-seribu',
'<p>Rumah Kaki Seribu atau Igkojei merupakan mahakarya arsitektur tradisional Suku Arfak yang telah menarik perhatian para peneliti dan arsitektur dari seluruh dunia. Keunikan utamanya terletak pada sistem konstruksi yang menggunakan puluhan hingga ratusan tiang penyangga.</p><p>Yang menakjubkan, seluruh konstruksi Rumah Kaki Seribu dibangun tanpa menggunakan satu pun paku. Semua sambungan menggunakan teknik ikatan rotan dan tali hutan yang telah disempurnakan selama berabad-abad. Teknik ini justru memberikan fleksibilitas struktural yang menjadikan rumah tahan terhadap gempa.</p><p>Proses pembangunan Rumah Kaki Seribu melibatkan seluruh anggota masyarakat dalam tradisi gotong royong. Setiap tahap pembangunan diiringi dengan doa dan ritual khusus yang dipimpin oleh tetua adat.</p>',
'Mengungkap keajaiban arsitektur Rumah Kaki Seribu Suku Arfak yang dibangun tanpa paku namun mampu bertahan puluhan tahun.',
'published', 340);

-- Events
INSERT INTO events (title, slug, description, location, start_date, end_date, status) VALUES
('Festival Budaya Papua Barat Daya 2025', 'festival-budaya-papbar-2025',
'Festival tahunan yang menampilkan keragaman budaya Papua Barat Daya, termasuk tarian tradisional, musik, kuliner, dan pameran rumah adat. Festival ini bertujuan untuk melestarikan dan mempromosikan warisan budaya Papua Barat Daya kepada masyarakat luas.',
'Kota Sorong, Papua Barat Daya', '2025-08-17', '2025-08-20', 'completed'),

('Pameran Arsitektur Tradisional Papua', 'pameran-arsitektur-tradisional',
'Pameran yang menampilkan miniatur dan dokumentasi rumah adat dari berbagai suku di Papua Barat Daya. Pengunjung dapat melihat detail konstruksi dan filosofi di balik setiap rumah adat.',
'Museum Kota Sorong', '2025-10-01', '2025-10-15', 'completed'),

('Lomba Fotografi Rumah Adat Papua', 'lomba-foto-rumah-adat',
'Kompetisi fotografi dengan tema rumah adat Papua Barat Daya. Terbuka untuk fotografer profesional dan amatir dari seluruh Indonesia.',
'Online & Kota Sorong', '2026-03-01', '2026-04-30', 'completed'),

('Seminar Pelestarian Budaya Papua Barat Daya', 'seminar-pelestarian-budaya',
'Seminar nasional tentang upaya pelestarian budaya dan arsitektur tradisional Papua Barat Daya. Menghadirkan pembicara dari kalangan akademisi, budayawan, dan pemerintah daerah.',
'Universitas Papua, Kota Sorong', '2026-09-15', '2026-09-16', 'upcoming');

-- FAQs
INSERT INTO faqs (question, answer, sort_order, is_active) VALUES
('Apa itu Sistem Informasi Rumah Adat Papua Barat Daya?', 'Sistem Informasi Rumah Adat Papua Barat Daya adalah platform digital yang menyediakan informasi lengkap tentang rumah-rumah adat tradisional dari berbagai suku di wilayah Papua Barat Daya, termasuk sejarah, arsitektur, filosofi, dan lokasi rumah adat.', 1, 1),
('Siapa yang dapat mengakses website ini?', 'Website ini dapat diakses oleh siapa saja, termasuk masyarakat umum, wisatawan, mahasiswa, peneliti, dan pemerintah daerah. Semua informasi tersedia secara gratis.', 2, 1),
('Bagaimana cara menemukan lokasi rumah adat?', 'Anda dapat menggunakan fitur Peta Persebaran yang tersedia di menu utama. Setiap rumah adat ditandai dengan marker pada peta interaktif yang menampilkan foto, nama, dan lokasi rumah adat.', 3, 1),
('Apakah data di website ini akurat?', 'Data yang ditampilkan dikumpulkan dari berbagai sumber terpercaya, termasuk penelitian akademis, dokumentasi pemerintah daerah, dan wawancara dengan tokoh adat. Kami terus memperbarui data untuk menjaga akurasi.', 4, 1),
('Bagaimana cara menghubungi pengelola website?', 'Anda dapat menghubungi kami melalui halaman Kontak yang tersedia di menu utama. Silakan isi formulir kontak dengan pertanyaan atau saran Anda.', 5, 1),
('Apakah saya bisa berkontribusi menambahkan informasi?', 'Tentu! Kami menerima kontribusi informasi dari siapa saja. Silakan hubungi kami melalui halaman Kontak untuk menyampaikan informasi yang ingin ditambahkan.', 6, 1);

-- Settings
INSERT INTO settings (setting_key, setting_value, description) VALUES
('site_name', 'Sistem Informasi Rumah Adat Papua Barat Daya', 'Nama website'),
('site_description', 'Platform digital untuk mengenal rumah adat tradisional Papua Barat Daya di Kota Sorong', 'Deskripsi website'),
('site_email', 'info@rumahadatpapbar.id', 'Email website'),
('site_phone', '+62 951 123456', 'Nomor telepon'),
('site_address', 'Jl. Basuki Rahmat No. 1, Kota Sorong, Papua Barat Daya', 'Alamat kantor'),
('site_facebook', 'https://facebook.com/rumahadatpapbar', 'URL Facebook'),
('site_instagram', 'https://instagram.com/rumahadatpapbar', 'URL Instagram'),
('site_youtube', 'https://youtube.com/@rumahadatpapbar', 'URL YouTube'),
('site_maps_center_lat', '-1.0', 'Latitude pusat peta'),
('site_maps_center_lng', '132.0', 'Longitude pusat peta'),
('site_maps_zoom', '8', 'Zoom level peta default');

-- References
INSERT INTO `references` (rumah_adat_id, title, author, year, url, type) VALUES
(1, 'Arsitektur Tradisional Suku Maybrat di Papua Barat', 'Dr. Yohanes Waroy', 2019, NULL, 'book'),
(1, 'Tradisi Fani Mol Fali dan Rumah Adat Mod', 'Universitas Papua', 2020, 'https://unipa.ac.id/journal/fani-mol-fali', 'journal'),
(2, 'Rumah Kaki Seribu: Warisan Arsitektur Suku Arfak', 'Prof. Benyamin Mambor', 2018, NULL, 'book'),
(2, 'Igkojei: The Thousand-Footed House of Arfak Mountains', 'National Geographic Indonesia', 2021, 'https://nationalgeographic.co.id/igkojei', 'website'),
(3, 'Kebudayaan Suku Moi di Kota Sorong', 'Dinas Kebudayaan Kota Sorong', 2022, NULL, 'other'),
(4, 'Arsitektur Vernakular Pesisir Raja Ampat', 'Dr. Sarah Rumbiak', 2020, NULL, 'journal');

-- Referensi/galeri placeholder
INSERT INTO gallery (rumah_adat_id, image, caption, is_featured) VALUES
(1, '/uploads/gallery/mod-1.jpg', 'Tampak depan Rumah Mod Suku Maybrat', 1),
(1, '/uploads/gallery/mod-2.jpg', 'Interior Rumah Mod', 0),
(2, '/uploads/gallery/kaki-seribu-1.jpg', 'Rumah Kaki Seribu di Pegunungan Arfak', 1),
(2, '/uploads/gallery/kaki-seribu-2.jpg', 'Detail tiang penyangga Rumah Kaki Seribu', 0),
(3, '/uploads/gallery/ebei-1.jpg', 'Rumah Ebei Suku Moi di Kota Sorong', 1),
(4, '/uploads/gallery/maya-1.jpg', 'Rumah Kayu Maya di atas air Raja Ampat', 1);

-- Videos
INSERT INTO videos (rumah_adat_id, title, url, thumbnail, description) VALUES
(1, 'Dokumentasi Rumah Mod Suku Maybrat', 'https://www.youtube.com/watch?v=example1', NULL, 'Video dokumentasi tentang Rumah Mod, rumah adat tradisional Suku Maybrat di Kabupaten Maybrat.'),
(2, 'Eksplorasi Rumah Kaki Seribu di Pegunungan Arfak', 'https://www.youtube.com/watch?v=example2', NULL, 'Video eksplorasi Rumah Kaki Seribu atau Igkojei, rumah adat ikonik Suku Arfak.'),
(3, 'Rumah Ebei: Warisan Suku Moi', 'https://www.youtube.com/watch?v=example3', NULL, 'Dokumentasi Rumah Ebei, rumah adat tradisional Suku Moi di Kota Sorong.');

-- Activity Log awal
INSERT INTO activity_logs (user_id, action, description, ip_address) VALUES
(1, 'LOGIN', 'Admin berhasil login ke sistem', '127.0.0.1'),
(1, 'CREATE', 'Menambahkan data rumah adat: Rumah Mod', '127.0.0.1'),
(1, 'CREATE', 'Menambahkan data rumah adat: Rumah Kaki Seribu', '127.0.0.1');
