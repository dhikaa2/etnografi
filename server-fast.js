const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 5000;
const IMAGES_DIR = 'C:\\Users\\MyBook Hype AMD\\.gemini\\antigravity\\brain\\010f5cb3-c85b-40b0-a58e-2a86d6904f23';

// Mock Data (Tanpa perlu koneksi database sementara)
const mockData = {
  rumahAdat: [
    {
      id: 1,
      name: "Rumah Mod",
      slug: "rumah-mod",
      cover_image: "/images/rumah-mod.jpg",
      regency: "Kabupaten Maybrat",
      district: "Ayamaru",
      tribe: "Suku Maybrat",
      history: "Rumah Mod adalah rumah adat tradisional Suku Maybrat yang telah ada sejak ratusan tahun silam. Rumah ini merupakan pusat kehidupan sosial dan budaya masyarakat Maybrat.",
      philosophy: "Rumah Mod memiliki filosofi mendalam yang mencerminkan hubungan manusia dengan alam dan sesama. Bentuk atap yang menjulang tinggi melambangkan penghormatan kepada Sang Pencipta.",
      architecture: "Struktur berbentuk persegi panjang dengan atap tinggi berbahan daun sagu. Konstruksi rumah menggunakan sistem panggung rendah.",
      building_materials: "Kayu besi, daun sagu, rotan, tali hutan, kulit kayu.",
      function_desc: "Tempat tinggal keluarga besar, tempat musyawarah adat, dan ritual khusus.",
      uniqueness: "Dibangun tanpa menggunakan paku sama sekali, melainkan menggunakan ikatan rotan dan tali hutan.",
      location: "Ayamaru, Kabupaten Maybrat, Papua Barat Daya",
      latitude: -1.3972,
      longitude: 132.1815
    },
    {
      id: 2,
      name: "Rumah Kaki Seribu (Igkojei)",
      slug: "rumah-kaki-seribu",
      cover_image: "/images/rumah-kaki-seribu.jpg",
      regency: "Kabupaten Tambrauw",
      district: "Fef",
      tribe: "Suku Arfak",
      history: "Rumah Kaki Seribu (Igkojei) merupakan rumah adat tradisional Suku Arfak. Rumah ini telah menjadi ikon budaya Papua dan dikenal karena arsitekturnya yang unik.",
      philosophy: "Filosofi Rumah Kaki Seribu menggambarkan pandangan hidup tentang kekuatan dalam persatuan. Setiap tiang melambangkan anggota keluarga yang saling menopang.",
      architecture: "Rumah panggung tinggi yang didukung oleh puluhan hingga ratusan tiang kayu bulat menyerupai kaki seribu.",
      building_materials: "Kayu lokal, daun pandan hutan, kulit kayu, rotan.",
      function_desc: "Tempat perlindungan dari musuh/binatang buas, musyawarah adat, dan tempat tinggal.",
      uniqueness: "Jumlah tiang penyangga yang sangat banyak (bisa mencapai ratusan) menjadikan rumah ini unik di antara rumah adat lainnya.",
      location: "Pegunungan Arfak, Kabupaten Tambrauw",
      latitude: -1.135,
      longitude: 133.875
    },
    {
      id: 3,
      name: "Rumah Ebei",
      slug: "rumah-ebei",
      cover_image: "/images/rumah-ebei.jpg",
      regency: "Kota Sorong",
      district: "Sorong Kota",
      tribe: "Suku Moi",
      history: "Rumah Ebei adalah rumah adat tradisional Suku Moi, penduduk asli wilayah Kota Sorong.",
      philosophy: "Melambangkan kesederhanaan dan keharmonisan hidup Suku Moi dengan alam sekitar.",
      architecture: "Struktur panggung rendah dengan atap berbentuk pelana dari anyaman daun sagu.",
      building_materials: "Kayu lokal, pelepah sagu, daun sagu.",
      function_desc: "Tempat tinggal keluarga dan penyimpanan hasil bumi.",
      uniqueness: "Desain yang adaptif dengan iklim pesisir, memberikan sirkulasi udara yang sejuk.",
      location: "Kota Sorong, Papua Barat Daya",
      latitude: -0.87833,
      longitude: 131.287
    },
    {
      id: 4,
      name: "Rumah Kayu Maya",
      slug: "rumah-kayu-maya",
      cover_image: "/images/rumah-kayu-maya.jpg",
      regency: "Kabupaten Raja Ampat",
      district: "Waigeo Selatan",
      tribe: "Suku Maya",
      history: "Rumah Kayu Maya adalah rumah adat pesisir yang mendiami wilayah kepulauan Raja Ampat.",
      philosophy: "Rumah yang dibangun di atas air melambangkan hubungan yang tak terpisahkan antara masyarakat Maya dan laut sebagai sumber kehidupan.",
      architecture: "Dibangun dengan struktur panggung di atas laut dangkal menggunakan tiang kayu yang kuat.",
      building_materials: "Kayu bakau, kayu besi, daun sagu, rotan.",
      function_desc: "Tempat tinggal, penyimpanan alat tangkap nelayan, dan interaksi sosial masyarakat maritim.",
      uniqueness: "Desain khusus di atas permukaan air laut yang mampu menyesuaikan pasang surut.",
      location: "Waigeo, Kabupaten Raja Ampat, Papua Barat Daya",
      latitude: -0.2335,
      longitude: 130.8075
    }
  ],
  tribes: [
    { id: 1, name: "Suku Moi", description: "Suku asli yang mendiami wilayah Kota Sorong dan sekitarnya. Dikenal dengan tradisi kepemilikan tanah adat yang kuat." },
    { id: 2, name: "Suku Maybrat", description: "Suku yang mendiami wilayah Kabupaten Maybrat. Dikenal dengan tradisi Fani Mol Fali (sistem pertukaran mas kawin)." },
    { id: 3, name: "Suku Arfak", description: "Suku pegunungan. Terkenal dengan Rumah Kaki Seribu (Igkojei) yang ikonik." },
    { id: 4, name: "Suku Maya", description: "Suku pesisir laut. Suku pelaut ulung yang mendiami perairan Raja Ampat dan sekitarnya." }
  ],
  articles: [
    { id: 1, title: "Mengenal Tradisi Fani Mol Fali Suku Maybrat", slug: "tradisi-maybrat", content: "Fani Mol Fali adalah sistem pertukaran mas kawin..." },
    { id: 2, title: "Sejarah Kota Sorong", slug: "sejarah-sorong", content: "Sorong bermula dari kampung nelayan kecil..." }
  ],
  faqs: [
    { question: "Apa itu Sistem Informasi Rumah Adat Papua Barat Daya?", answer: "Platform digital untuk melestarikan arsitektur dan budaya rumah adat." },
    { question: "Siapa saja yang bisa berkontribusi menambahkan data?", answer: "Siapapun bisa berkontribusi melalui halaman Kontak." }
  ]
};

// Penyimpanan pesan kontak (in-memory, reset saat server restart)
const contactMessages = [];

const server = http.createServer((req, res) => {
  // CORS Headers
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    res.writeHead(204);
    res.end();
    return;
  }

  // Serve gambar lokal dari folder brain
  if (req.url.startsWith('/images/')) {
    const imgName = req.url.replace('/images/', '');
    // Map nama ke file asli
    const imgMap = {
      'rumah-mod.jpg': 'rumah_mod_1784182338085.jpg',
      'rumah-kaki-seribu.jpg': 'rumah_kaki_seribu_1784182360521.jpg',
      'rumah-ebei.jpg': 'rumah_ebei_1784182430345.jpg',
      'rumah-kayu-maya.jpg': 'rumah_kayu_maya_1784182488101.jpg',
      'hero-bg.jpg': 'hero_papua_bg_1784182527278.jpg'
    };
    const realFile = imgMap[imgName];
    if (realFile) {
      const imgPath = path.join(IMAGES_DIR, realFile);
      fs.readFile(imgPath, (err, data) => {
        if (err) {
          res.writeHead(404);
          res.end('Image not found');
        } else {
          res.writeHead(200, { 'Content-Type': 'image/jpeg' });
          res.end(data);
        }
      });
    } else {
      res.writeHead(404);
      res.end('Image not found');
    }
    return;
  }

  // API Endpoints
  if (req.url === '/api/rumah-adat') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ success: true, data: mockData.rumahAdat }));
    return;
  }
  if (req.url === '/api/tribes') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ success: true, data: mockData.tribes }));
    return;
  }
  if (req.url === '/api/articles') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ success: true, data: mockData.articles }));
    return;
  }
  if (req.url === '/api/faqs') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ success: true, data: mockData.faqs }));
    return;
  }
  if (req.url === '/api/contacts/list') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ success: true, data: contactMessages }));
    return;
  }
  if (req.url === '/api/contacts' && req.method === 'POST') {
    let body = '';
    req.on('data', chunk => body += chunk.toString());
    req.on('end', () => {
      try {
        const data = JSON.parse(body);
        const msg = {
          ...data,
          is_read: false,
          created_at: new Date().toLocaleString('id-ID')
        };
        contactMessages.unshift(msg);
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ success: true, message: 'Pesan berhasil terkirim!' }));
      } catch(e) {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ success: false, message: 'Data tidak valid.' }));
      }
    });
    return;
  }

  // Serve Frontend HTML
  if (req.url === '/' || !req.url.startsWith('/api')) {
    const filePath = path.join(__dirname, 'public', 'index.html');
    fs.readFile(filePath, (err, content) => {
      if (err) {
        res.writeHead(500);
        res.end('Terjadi kesalahan memuat halaman: ' + err.code);
      } else {
        res.writeHead(200, { 'Content-Type': 'text/html' });
        res.end(content, 'utf-8');
      }
    });
  }
});

server.listen(PORT, () => {
  console.log(`=================================================`);
  console.log(`WEB BERHASIL DIJALANKAN! (Versi Tanpa Library)`);
  console.log(`Silakan buka browser dan akses link di bawah ini:`);
  console.log(`http://localhost:${PORT}`);
  console.log(`=================================================`);
});
