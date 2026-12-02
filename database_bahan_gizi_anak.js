/**
 * database.js
 * Database Kamus Bahan Kemasan, Alergen, Poin Positif, & Referensi Gizi Anak
 * Digunakan oleh aplikasi CekJajan Anak v1.0.0
 */

window.CEKJAJAN_DB = {
  // 1. Aturan Bahan Tambahan Pangan (BTP), Gula Tersembunyi & Zat yang Perlu Diwaspadai
  ingredientRules: [
    {
      keywords: [
        'aspartam', 'aspartame', 'sukralosa', 'sucralose',
        'asesulfam', 'acesulfame', 'sakarin', 'saccharin',
        'siklamat', 'cyclamate', 'neotam'
      ],
      nama: 'Pemanis Buatan Sintetis',
      alasan: 'Pemanis buatan tidak disarankan untuk anak-anak karena dapat memengaruhi preferensi rasa manis berlebih dan sensitivitas pencernaan.',
      penalty: 3,
      forceStatus: 'HINDARI',
      negatif: 'Mengandung pemanis buatan sintetis yang sebaiknya dihindari anak.'
    },
    {
      keywords: [
        'tartrazin', 'tartrazine', '19140',
        'kuning fcf', 'sunset yellow', '15985',
        'merah allura', 'allura red', '16035',
        'ponceau', '16255',
        'karmoisin', 'carmoisine', '14720',
        'eritrosin', '45430',
        'biru berlian', 'brilliant blue', '42090'
      ],
      nama: 'Pewarna Sintetis (Azo / Buatan)',
      alasan: 'Pewarna makanan sintetis (seperti Tartrazin, Kuning FCF, Merah Allura) sebaiknya dibatasi pada anak karena berpotensi memicu alergi atau hiperaktivitas pada anak yang sensitif.',
      penalty: 2,
      negatif: 'Menggunakan pewarna makanan sintetis buatan.'
    },
    {
      keywords: [
        'mononatrium glutamat', 'monosodium glutamate', 'msg',
        'vetsin', 'micin', 'dinatrium inosinat', 'dinatrium guanilat',
        'penguat rasa'
      ],
      nama: 'Penguat Rasa (MSG / Inosinat / Guanilat)',
      alasan: 'Membuat rasa gurih sangat kuat sehingga berisiko membuat anak menolak makanan alami di rumah (sayur, sup, buah) yang rasanya lebih ringan.',
      penalty: 2,
      negatif: 'Mengandung penguat rasa sintetis (MSG/sejenisnya).'
    },
    {
      keywords: [
        'natrium benzoat', 'sodium benzoate',
        'kalium sorbat', 'potassium sorbate',
        'natrium nitrit', 'sodium nitrite',
        'bha', 'bht', 'tbhq', 'sulfit', 'metabisulfit'
      ],
      nama: 'Pengawet / Antioksidan Sintetis',
      alasan: 'Bahan pengawet kimia (seperti benzoat, nitrit, atau TBHQ) perlu dibatasi konsumsinya pada anak usia pertumbuhan.',
      penalty: 2,
      negatif: 'Mengandung pengawet/antioksidan kimia sintetis.'
    },
    {
      keywords: [
        'sirup jagung tinggi fruktosa', 'high fructose corn syrup', 'hfcs',
        'sirup fruktosa', 'sirup glukosa', 'dekstrosa',
        'maltodekstrin', 'sukrosa', 'gula invert'
      ],
      nama: 'Gula Tambahan / Sirup Fruktosa-Glukosa',
      alasan: 'Bentuk gula sederhana yang cepat menaikkan gula darah, meningkatkan risiko karies gigi, dan obesitas anak jika dikonsumsi rutin.',
      penalty: 1,
      negatif: 'Mengandung gula tambahan / sirup glukosa-fruktosa.'
    },
    {
      keywords: [
        'lemak trans', 'trans fat', 'terhidrogenasi',
        'hydrogenated', 'shortening', 'lemak reroti'
      ],
      nama: 'Lemak Reroti / Terhidrogenasi',
      alasan: 'Berpotensi mengandung lemak trans yang kurang baik untuk kesehatan jantung dan metabolisme jangka panjang.',
      penalty: 2,
      negatif: 'Mengandung lemak reroti / minyak terhidrogenasi.'
    },
    {
      keywords: [
        'kafein', 'caffeine', 'ekstrak kopi', 'kopi bubuk', 'guarana'
      ],
      nama: 'Kafein / Ekstrak Kopi',
      alasan: 'Kafein dapat mengganggu kualitas tidur, membuat anak gelisah, dan meningkatkan detak jantung.',
      penalty: 3,
      forceStatus: 'HINDARI',
      negatif: 'Mengandung kafein yang tidak sesuai untuk anak.'
    }
  ],

  // 2. Kamus Alergen Utama
  allergenKeywords: [
    {
      id: 'Susu',
      label: 'Susu / Laktosa',
      keywords: ['susu', 'milk', 'whey', 'kasein', 'casein', 'laktosa', 'lactose', 'keju', 'cheese', 'mentega', 'butter', 'krim']
    },
    {
      id: 'Kacang',
      label: 'Kacang',
      keywords: ['kacang', 'peanut', 'almond', 'mete', 'cashew', 'hazelnut', 'walnut', 'pistachio']
    },
    {
      id: 'Gluten',
      label: 'Gluten / Gandum',
      keywords: ['terigu', 'gandum', 'wheat', 'gluten', 'oat', 'barley', 'malt']
    },
    {
      id: 'Telur',
      label: 'Telur',
      keywords: ['telur', 'egg', 'albumin', 'lisozim']
    },
    {
      id: 'Kedelai',
      label: 'Kedelai',
      keywords: ['kedelai', 'soy', 'soya', 'lesitin kedelai', 'soy lecithin']
    }
  ],

  // 3. Kamus Poin Positif Nutrisi
  positiveKeywords: [
    {
      keywords: ['gandum utuh', 'whole wheat', 'oat', 'quinoa', 'beras merah'],
      text: 'Mengandung biji-bijian utuh (whole grain/oat) yang kaya serat.'
    },
    {
      keywords: ['susu sapi segar', 'susu segar', 'fresh milk'],
      text: 'Menggunakan susu sapi segar sebagai sumber protein dan kalsium.'
    },
    {
      keywords: ['zat besi', 'iron', 'kalsium', 'calcium', 'zinc', 'seng', 'dha', 'omega'],
      text: 'Diperkaya mineral penting (kalsium/zat besi/DHA) untuk tumbuh kembang.'
    },
    {
      keywords: ['vitamin a', 'vitamin b', 'vitamin c', 'vitamin d', 'vitamin e', 'multivitamin'],
      text: 'Mengandung fortifikasi vitamin tambahan.'
    },
    {
      keywords: ['inulin', 'serat pangan', 'prebiotik', 'probiotik', 'lactobacillus'],
      text: 'Mengandung serat prebiotik/probiotik yang mendukung kesehatan pencernaan.'
    },
    {
      keywords: ['pewarna alami', 'kurkumin', 'klorofil', 'beta karoten', 'merah bit', 'ekstrak annatto'],
      text: 'Menggunakan pewarna alami dari ekstrak tumbuhan.'
    }
  ],

  // 4. Batas Maksimal Gula & Natrium per Porsi Camilan berdasarkan Usia Anak
  ageThresholds: {
    '1-3 Tahun': { maxSugarGram: 6, maxSodiumMg: 120 },
    '4-6 Tahun': { maxSugarGram: 9, maxSodiumMg: 170 },
    '7-12 Tahun': { maxSugarGram: 12, maxSodiumMg: 220 }
  }
};