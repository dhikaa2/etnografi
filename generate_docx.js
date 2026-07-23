const {
  Document, Packer, Paragraph, TextRun, AlignmentType
} = require('docx');
const fs = require('fs');
const path = require('path');

function bold(text, size = 24) { // size 24 is 12pt in docx half-points
  return new TextRun({ text, bold: true, size, font: 'Times New Roman' });
}
function normal(text, size = 24) {
  return new TextRun({ text, size, font: 'Times New Roman' });
}

function para(children, alignment = AlignmentType.JUSTIFIED) {
  return new Paragraph({
    children,
    alignment,
    spacing: { after: 120, line: 276 },
  });
}

function headingPara(text) {
  return new Paragraph({
    children: [bold(text, 24)],
    alignment: AlignmentType.CENTER,
    spacing: { after: 120, before: 200 },
  });
}

function subheading(text) {
  return new Paragraph({
    children: [bold(text, 24)],
    alignment: AlignmentType.LEFT,
    spacing: { after: 80, before: 120 },
  });
}

function emptyPara() {
  return new Paragraph({ children: [normal('')], spacing: { after: 60 } });
}

const doc = new Document({
  sections: [{
    properties: {
      page: {
        margin: { top: 1440, bottom: 1440, left: 1800, right: 1800 },
      }
    },
    children: [
      headingPara('KESIMPULAN DAN SARAN'),
      subheading('Kesimpulan'),
      para([
        normal('Penelitian ini berhasil membandingkan performa algoritma K-Means dan K-Medoids dalam pengelompokan kualitas air bersih menggunakan data pemantauan harian PDAM Tirta Remu Kota Sorong tahun 2025 yang terdiri dari 557 record dengan empat parameter, yaitu kekeruhan (NTU), pH, konduktivitas (COND), dan total zat terlarut (TDS). Berdasarkan hasil penelitian yang telah diuraikan, dapat ditarik beberapa kesimpulan sebagai berikut.'),
      ]),
      para([
        normal('Pertama, algoritma K-Means terbukti menghasilkan kualitas klastering yang lebih baik dibandingkan K-Medoids pada dataset kualitas air PDAM Tirta Remu. Hal ini dibuktikan secara konsisten oleh ketiga indeks evaluasi internal yang digunakan: Silhouette Score K-Means (0,3049) lebih tinggi dari K-Medoids (0,2334), Davies-Bouldin Index K-Means (1,2910) lebih rendah dari K-Medoids (1,4381), dan Calinski-Harabasz Index K-Means (209,90) lebih tinggi dari K-Medoids (165,95). Keunggulan K-Means pada ketiga indeks tersebut secara simultan menunjukkan bahwa klaster yang terbentuk oleh K-Means lebih kompak secara internal dan lebih terpisah antar klaster.'),
      ]),
      para([
        normal('Kedua, K-Means berhasil membentuk tiga klaster yang bermakna secara praktis. Klaster 0 (293 data, 52,6%) merepresentasikan kondisi air baik dengan kekeruhan rendah rata-rata 1,630 NTU. Klaster 1 (165 data, 29,6%) merepresentasikan kondisi yang perlu perhatian dengan rata-rata NTU 4,764 yang mendekati ambang batas baku mutu. Klaster 2 (99 data, 17,8%) merepresentasikan kondisi anomali konduktivitas dengan rata-rata COND sangat rendah (13,662 µS/cm) yang memerlukan investigasi lebih lanjut. Pengelompokan ini memberikan informasi yang lebih sistematis dan objektif dibandingkan kategorisasi manual yang selama ini dilakukan.'),
      ]),
      para([
        normal('Ketiga, dari sisi efisiensi komputasi, K-Means juga sedikit lebih cepat (0,0239 detik) dibandingkan K-Medoids (0,0251 detik), meskipun perbedaan ini tidak signifikan pada skala dataset saat ini. Secara keseluruhan, algoritma K-Means direkomendasikan sebagai metode klastering yang lebih sesuai untuk diterapkan pada data kualitas air harian PDAM Tirta Remu Kota Sorong.'),
      ]),
      emptyPara(),
      subheading('Saran'),
      para([
        normal('Berdasarkan hasil dan keterbatasan penelitian ini, beberapa saran dikemukakan untuk pengembangan ke depan. Pertama, PDAM Tirta Remu Kota Sorong disarankan untuk mengimplementasikan algoritma K-Means sebagai sistem kategorisasi kualitas air otomatis berbasis data harian, sehingga dapat mendeteksi lebih cepat hari-hari dengan kondisi kualitas air yang menyimpang dari normal dan mendukung pengambilan keputusan operasional yang lebih responsif.'),
      ]),
      para([
        normal('Kedua, penelitian selanjutnya disarankan untuk menambahkan parameter kualitas air yang lebih lengkap, seperti kandungan bakteri coliform, kadar klorin, dan parameter kimia lainnya sesuai Permenkes No. 2 Tahun 2023, guna menghasilkan pengelompokan yang lebih komprehensif dan relevan secara klinis.'),
      ]),
      para([
        normal('Ketiga, eksplorasi algoritma klastering lain seperti DBSCAN (Density-Based Spatial Clustering of Applications dengan Noise) atau Fuzzy C-Means perlu dilakukan pada penelitian berikutnya, mengingat data kualitas air bersifat kontinum tanpa batas pemisah yang tegas antar kategori, sehingga berpotensi menghasilkan nilai Silhouette Score yang lebih tinggi dari yang diperoleh dalam penelitian ini.'),
      ]),
      para([
        normal('Keempat, perlu dilakukan validasi eksternal terhadap hasil klastering dengan membandingkan label klaster yang dihasilkan algoritma terhadap hasil uji laboratorium lengkap atau penilaian ahli kualitas air, agar makna setiap klaster dapat dikonfirmasi secara lebih ilmiah dan dapat dipertanggungjawabkan kepada instansi terkait.'),
      ]),
      para([
        normal('Kelima, penelitian ini menggunakan data dari satu PDAM sehingga penelitian replikasi pada sistem distribusi air di daerah lain diperlukan untuk menguji generalisasi temuan bahwa K-Means lebih unggul dari K-Medoids dalam konteks pemantauan kualitas air bersih di Indonesia.'),
      ]),
    ],
  }],
});

const outputPath = path.join(__dirname, 'kesimpulan_dan_saran.docx');
Packer.toBuffer(doc).then(buf => {
  fs.writeFileSync(outputPath, buf);
  console.log(`Dokumen kesimpulan dan saran berhasil dibuat di: ${outputPath}`);
});
