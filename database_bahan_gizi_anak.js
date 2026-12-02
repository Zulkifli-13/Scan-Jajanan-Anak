/**
 * database.js
 * Database Kamus Bahan Kemasan, Kode E-Number, Alergen, Nutrisi Positif,
 * & Referensi Produk Populer Indonesia untuk CekJajan Anak v1.0.0
 */

window.CEKJAJAN_DB = {
  // 1. Aturan Bahan Tambahan Pangan (BTP), Kode E-Number, & Zat yang Perlu Diwaspadai
  ingredientRules: [
    {
      keywords: [
        'aspartam', 'aspartame', 'e951',
        'sukralosa', 'sucralose', 'e955',
        'asesulfam', 'acesulfame', 'e950',
        'sakarin', 'saccharin', 'e954',
        'siklamat', 'cyclamate', 'e952',
        'neotam', 'neotame', 'e961',
        'pemanis buatan', 'artificial sweetener'
      ],
      nama: 'Pemanis Buatan Sintetis',
      alasan: 'Pemanis buatan tidak disarankan untuk anak-anak karena dapat memengaruhi preferensi rasa manis berlebih, nafsu makan, serta sensitivitas pencernaan.',
      penalty: 3,
      forceStatus: 'HINDARI',
      negatif: 'Mengandung pemanis buatan sintetis yang sebaiknya dihindari anak.'
    },
    {
      keywords: [
        'tartrazin', 'tartrazine', '19140', 'e102',
        'kuning fcf', 'sunset yellow', '15985', 'e110',
        'merah allura', 'allura red', '16035', 'e129',
        'ponceau', '16255', 'e124',
        'karmoisin', 'carmoisine', 'azorubine', '14720', 'e122',
        'eritrosin', 'erythrosine', '45430', 'e127',
        'biru berlian', 'brilliant blue', '42090', 'e133',
        'indigotin', '73015', 'e132',
        'hijau fcf', 'fast green', '42053', 'e143',
        'pewarna sintetis', 'pewarna buatan'
      ],
      nama: 'Pewarna Sintetis (Azo / Buatan)',
      alasan: 'Pewarna makanan sintetis (seperti Tartrazin, Kuning FCF, Merah Allura, Biru Berlian) perlu dibatasi karena berpotensi memicu alergi kulit, asma, atau hiperaktivitas pada anak yang sensitif.',
      penalty: 2,
      negatif: 'Menggunakan pewarna makanan sintetis buatan.'
    },
    {
      keywords: [
        'mononatrium glutamat', 'monosodium glutamate', 'msg', 'e621',
        'vetsin', 'micin',
        'dinatrium inosinat', 'disodium inosinate', 'e631',
        'dinatrium guanilat', 'disodium guanylate', 'e627',
        'dinatrium 5-ribonukleotida', 'ribonucleotide', 'e635',
        'ekstrak ragi terhidrolisis', 'hydrolyzed vegetable protein', 'hvp',
        'penguat rasa'
      ],
      nama: 'Penguat Rasa (MSG / Inosinat / Guanilat)',
      alasan: 'Memberikan rasa gurih umami yang sangat kuat sehingga berisiko membuat anak menolak makanan alami rumahan (sayur, sup, buah, ikan) yang rasanya lebih ringan.',
      penalty: 2,
      negatif: 'Mengandung penguat rasa sintetis (MSG/sejenisnya).'
    },
    {
      keywords: [
        'natrium benzoat', 'sodium benzoate', 'e211',
        'kalium benzoat', 'potassium benzoate', 'e212',
        'asam benzoat', 'benzoic acid', 'e210',
        'kalium sorbat', 'potassium sorbate', 'e202',
        'asam sorbat', 'sorbic acid', 'e200',
        'natrium propionat', 'sodium propionate', 'e281',
        'kalsium propionat', 'calcium propionate', 'e282',
        'sulfit', 'metabisulfit', 'e220', 'e221', 'e223'
      ],
      nama: 'Pengawet Kimia Sintetis',
      alasan: 'Pengawet kimia (seperti benzoat, sorbat, propionat, atau sulfit) sebaiknya dibatasi pada anak usia pertumbuhan agar tidak membebani metabolisme hati dan ginjal.',
      penalty: 2,
      negatif: 'Mengandung bahan pengawet kimia sintetis.'
    },
    {
      keywords: [
        'natrium nitrit', 'sodium nitrite', 'e250',
        'natrium nitrat', 'sodium nitrate', 'e251',
        'kalium nitrit', 'e249', 'kalium nitrat', 'e252'
      ],
      nama: 'Pengawet Nitrit / Nitrat (Daging Olahan)',
      alasan: 'Umum digunakan pada sosis/nugget kemasan; konsumsi rutin pada anak sebaiknya dihindari karena nitrit dapat membentuk senyawa nitrosamin yang kurang baik bagi kesehatan.',
      penalty: 3,
      forceStatus: 'HINDARI',
      negatif: 'Mengandung pengawet nitrit/nitrat (umum pada daging olahan kemasan).'
    },
    {
      keywords: [
        'bha', 'butylated hydroxyanisole', 'e320',
        'bht', 'butylated hydroxytoluene', 'e321',
        'tbhq', 'tertiary butylhydroquinone', 'e319',
        'propil galat', 'propyl gallate', 'e310'
      ],
      nama: 'Antioksidan Sintetis Minyak (TBHQ / BHA / BHT)',
      alasan: 'Antioksidan sintetis untuk mencegah minyak tengik pada keripik/mi instan; perlu dibatasi pada anak karena berisiko memicu sensitivitas pencernaan jika dikonsumsi sering.',
      penalty: 2,
      negatif: 'Mengandung antioksidan minyak sintetis (TBHQ/BHA/BHT).'
    },
    {
      keywords: [
        'sirup jagung tinggi fruktosa', 'high fructose corn syrup', 'hfcs',
        'sirup fruktosa', 'sirup glukosa', 'glucose syrup',
        'dekstrosa', 'dextrose', 'maltodekstrin', 'maltodextrin',
        'sukrosa', 'sucrose', 'gula invert', 'invert sugar',
        'sirup maltose', 'gula tebu', 'karamel'
      ],
      nama: 'Gula Tambahan / Sirup Glukosa-Fruktosa',
      alasan: 'Bentuk gula sederhana yang cepat menaikkan gula darah, meningkatkan risiko karies gigi (gigi berlubang), hiperaktivitas sesaat, dan obesitas anak.',
      penalty: 1,
      negatif: 'Mengandung gula tambahan / sirup glukosa-fruktosa.'
    },
    {
      keywords: [
        'lemak trans', 'trans fat',
        'terhidrogenasi', 'hydrogenated', 'partially hydrogenated',
        'shortening', 'lemak reroti', 'margarin industri'
      ],
      nama: 'Lemak Reroti / Minyak Terhidrogenasi',
      alasan: 'Berpotensi mengandung lemak trans yang dapat meningkatkan kolesterol jahat dan kurang baik untuk pembuluh darah serta metabolisme jangka panjang.',
      penalty: 2,
      negatif: 'Mengandung lemak reroti / minyak terhidrogenasi (potensi lemak trans).'
    },
    {
      keywords: [
        'kafein', 'caffeine',
        'ekstrak kopi', 'kopi bubuk', 'coffee',
        'guarana', 'taurin', 'taurine', 'ekstrak teh hitam'
      ],
      nama: 'Kafein / Stimulan (Kopi / Guarana / Taurin)',
      alasan: 'Zat stimulan dapat mengganggu kualitas tidur anak, menyebabkan gelisah, jantung berdebar, dan menghambat penyerapan kalsium serta zat besi.',
      penalty: 3,
      forceStatus: 'HINDARI',
      negatif: 'Mengandung kafein atau stimulan yang tidak sesuai untuk anak.'
    },
    {
      keywords: [
        'natrium bikarbonat', 'natrium tripolifosfat', 'tripolyphosphate', 'e451',
        'natrium fosfat', 'sodium phosphate', 'e339',
        'kalium klorida', 'potassium chloride', 'garam berlebih'
      ],
      nama: 'Garam Fosfat / Penstabil Natrium Tinggi',
      alasan: 'Menambah beban asupan natrium dan fosfat yang jika berlebihan kurang baik untuk kesehatan ginjal dan penyerapan kalsium tulang anak.',
      penalty: 1,
      negatif: 'Mengandung garam fosfat / penstabil berbasis natrium.'
    },
    {
      keywords: [
        'perisa sintetik', 'perisa artifisial', 'artificial flavor',
        'perisa identik alami', 'nature identical flavor'
      ],
      nama: 'Perisa Sintetik / Identik Alami',
      alasan: 'Aroma dan rasa buatan yang intens dapat membiasakan lidah anak pada rasa ekstrem dibandingkan rasa alami buah atau makanan segar.',
      penalty: 1,
      negatif: 'Menggunakan perisa sintetik / buatan.'
    }
  ],

  // 2. Kamus Alergen Utama (Lengkap dengan Turunan Bahan Kemasan)
  allergenKeywords: [
    {
      id: 'Susu',
      label: 'Susu / Laktosa',
      keywords: [
        'susu', 'milk', 'whey', 'kasein', 'casein', 'kaseinat', 'caseinate',
        'laktosa', 'lactose', 'keju', 'cheese', 'mentega', 'butter',
        'krim', 'cream', 'krimer', 'yogurt', 'yoghurt', 'padatan susu', 'skim'
      ]
    },
    {
      id: 'Kacang',
      label: 'Kacang-kacangan',
      keywords: [
        'kacang', 'peanut', 'almond', 'mete', 'cashew',
        'hazelnut', 'walnut', 'pistachio', 'macadamia', 'selai kacang'
      ]
    },
    {
      id: 'Gluten',
      label: 'Gluten / Gandum',
      keywords: [
        'terigu', 'gandum', 'wheat', 'gluten', 'oat',
        'barley', 'malt', 'rye', 'gandum hitam', 'semolina'
      ]
    },
    {
      id: 'Telur',
      label: 'Telur',
      keywords: [
        'telur', 'egg', 'albumin', 'ovalbumin', 'lisozim', 'lysozyme', 'kuning telur', 'putih telur'
      ]
    },
    {
      id: 'Kedelai',
      label: 'Kedelai',
      keywords: [
        'kedelai', 'soy', 'soya', 'lesitin kedelai', 'soy lecithin',
        'protein kedelai', 'isolat kedelai', 'tahu', 'tempe', 'kecap'
      ]
    },
    {
      id: 'Seafood',
      label: 'Ikan / Kerang / Udang',
      keywords: [
        'ikan', 'fish', 'udang', 'shrimp', 'prawn', 'kepiting', 'crab',
        'cumi', 'squid', 'kerang', 'shellfish', 'ekstrak ikan', 'minyak ikan', 'terasi'
      ]
    }
  ],

  // 3. Kamus Poin Positif Nutrisi & Bahan Alami
  positiveKeywords: [
    {
      keywords: ['gandum utuh', 'whole wheat', 'whole grain', 'oat', 'quinoa', 'beras merah', 'beras cokelat', 'jagung utuh'],
      text: 'Mengandung biji-bijian utuh (whole grain/oat) yang kaya serat dan memberi energi tahan lama.'
    },
    {
      keywords: ['susu sapi segar', 'susu segar', 'fresh milk', 'susu full cream'],
      text: 'Menggunakan susu asli sebagai sumber protein hewani dan kalsium alami.'
    },
    {
      keywords: ['zat besi', 'iron', 'kalsium', 'calcium', 'zinc', 'seng', 'dha', 'omega 3', 'omega-3', 'asam folat', 'yodium'],
      text: 'Diperkaya mineral & nutrisi penting (kalsium/zat besi/DHA/zinc) untuk tumbuh kembang otak dan tulang.'
    },
    {
      keywords: ['vitamin a', 'vitamin b', 'vitamin b1', 'vitamin b2', 'vitamin b6', 'vitamin b12', 'vitamin c', 'vitamin d', 'vitamin e', 'multivitamin'],
      text: 'Mengandung fortifikasi vitamin untuk mendukung daya tahan tubuh anak.'
    },
    {
      keywords: ['inulin', 'serat pangan', 'dietary fiber', 'prebiotik', 'probiotik', 'lactobacillus', 'bifidobacterium', 'fruktooligosakarida', 'fos'],
      text: 'Mengandung serat prebiotik/probiotik yang baik untuk kesehatan pencernaan anak.'
    },
    {
      keywords: ['pewarna alami', 'kurkumin', 'curcumin', 'klorofil', 'chlorophyll', 'beta karoten', 'beta-carotene', 'merah bit', 'beetroot', 'ekstrak annatto', 'karamel alami'],
      text: 'Menggunakan pewarna alami dari ekstrak tumbuhan/rempah.'
    },
    {
      keywords: ['buah asli', 'sari buah', 'puree buah', 'ekstrak buah', 'sayuran kering', 'bayam', 'wortel', 'brokoli', 'labu'],
      text: 'Mengandung bahan dari buah atau sayuran asli.'
    },
    {
      keywords: ['dipanggang', 'baked', 'tidak digoreng'],
      text: 'Diproses dengan cara dipanggang (baked) sehingga lebih rendah minyak jenuh.'
    }
  ],

  // 4. Batas Maksimal Gula & Natrium per Porsi Camilan berdasarkan Usia Anak
  // (Mengacu pada anjuran Kemenkes / WHO: max 10% total energi & porsi camilan ~15-20% kebutuhan harian)
  ageThresholds: {
    '1-3 Tahun': {
      maxSugarGram: 6,
      maxSodiumMg: 120,
      dailySugarLimit: 25,
      dailySodiumLimit: 800,
      catatanUsia: 'Balita 1–3 tahun sebaiknya menghindari gula/garam tambahan berlebih dan pemanis/pewarna buatan.'
    },
    '4-6 Tahun': {
      maxSugarGram: 9,
      maxSodiumMg: 170,
      dailySugarLimit: 30,
      dailySodiumLimit: 900,
      catatanUsia: 'Anak prasekolah 4–6 tahun membutuhkan camilan bergizi tinggi protein & kalsium dengan gula terbatas.'
    },
    '7-12 Tahun': {
      maxSugarGram: 12,
      maxSodiumMg: 220,
      dailySugarLimit: 35,
      dailySodiumLimit: 1200,
      catatanUsia: 'Anak usia sekolah 7–12 tahun perlu membatasi jajanan tinggi natrium/MSG dan minuman berpemanis.'
    }
  },

  // 5. Referensi Cepat Jajanan Populer Indonesia (untuk pencocokan otomatis berdasarkan nama produk jika teks komposisi singkat)
  knownProducts: [
    {
      aliases: ['regal', 'marie regal', 'biskuit marie'],
      namaResmi: 'Biskuit Marie Susu',
      komposisiDefault: 'Tepung terigu, gula, mentega, susu bubuk, telur, sirup glukosa, garam, pengembang natrium bikarbonat.',
      gulaGram: 6,
      natriumMg: 85
    },
    {
      aliases: ['milna', 'biskuit bayi milna'],
      namaResmi: 'Biskuit Bayi & Anak Fortifikasi',
      komposisiDefault: 'Tepung terigu, gula, minyak nabati, susu bubuk skim, inulin, kalsium karbonat, pengemulsi lesitin kedelai, DHA, zat besi, vitamin A, B1, B2, D.',
      gulaGram: 5,
      natriumMg: 65
    },
    {
      aliases: ['ultra milk plain', 'ultramilk putih', 'susu uht plain', 'susu uht full cream'],
      namaResmi: 'Susu UHT Full Cream Plain',
      komposisiDefault: 'Susu sapi segar 100%, kalsium alami, protein susu, vitamin A, D3, B2, B12.',
      gulaGram: 11,
      natriumMg: 105
    },
    {
      aliases: ['ultra milk cokelat', 'ultramilk coklat', 'susu uht cokelat'],
      namaResmi: 'Susu UHT Rasa Cokelat',
      komposisiDefault: 'Susu sapi segar, sukrosa, bubuk kakao, penstabil nabati, perisa sintetik cokelat.',
      gulaGram: 19,
      natriumMg: 115
    },
    {
      aliases: ['yakult'],
      namaResmi: 'Minuman Susu Fermentasi Probiotik',
      komposisiDefault: 'Air, sukrosa, susu bubuk skim, dekstrosa, bakteri Lactobacillus casei Shirota, perisa identik alami.',
      gulaGram: 10,
      natriumMg: 15
    },
    {
      aliases: ['nabati keju', 'richeese nabati', 'wafer nabati'],
      namaResmi: 'Wafer Krim Keju',
      komposisiDefault: 'Tepung terigu, gula, minyak nabati, whey bubuk, keju bubuk, pengemulsi lesitin kedelai, garam, penguat rasa mononatrium glutamat, pewarna kuning FCF CI 15985, vitamin A, B1, B2, B6, B12.',
      gulaGram: 8,
      natriumMg: 110
    },
    {
      aliases: ['oreo'],
      namaResmi: 'Biskuit Sandwich Cokelat Krim Vanila',
      komposisiDefault: 'Tepung terigu, gula, minyak nabati (mengandung antioksidan TBHQ), bubuk kakao, sirup fruktosa, pengembang, garam, pengemulsi lesitin kedelai, perisa sintetik vanila.',
      gulaGram: 11,
      natriumMg: 140
    },
    {
      aliases: ['taro', 'taro net'],
      namaResmi: 'Makanan Ringan Ekstrudat',
      komposisiDefault: 'Tepung terigu, minyak nabati, tapioka, gula, garam, bumbu rasa (mengandung penguat rasa mononatrium glutamat, dinatrium inosinat dan guanilat, kedelai, susu).',
      gulaGram: 3,
      natriumMg: 210
    },
    {
      aliases: ['chitato', 'lays', 'keripik kentang'],
      namaResmi: 'Keripik Kentang Rasa Gurih',
      komposisiDefault: 'Kentang, minyak kelapa sawit (mengandung antioksidan TBHQ), bumbu rasa (mengandung gula, garam, penguat rasa mononatrium glutamat, dinatrium ribonukleotida, susu, kedelai).',
      gulaGram: 2,
      natriumMg: 190
    },
    {
      aliases: ['sosis so nice', 'so nice', 'sosis siap makan'],
      namaResmi: 'Sosis Ayam Siap Makan',
      komposisiDefault: 'Daging ayam, air, pati tapioka, isolat protein kedelai, minyak nabati, garam, gula, penguat rasa mononatrium glutamat, penstabil fosfat, pengawet natrium nitrit, pewarna eritrosin CI 45430.',
      gulaGram: 2,
      natriumMg: 320
    },
    {
      aliases: ['teh kotak', 'teh botol', 'frestea', 'teh pucuk'],
      namaResmi: 'Minuman Teh Melati Kemasan',
      komposisiDefault: 'Air, gula, ekstrak daun teh melati, perisa sintetik melati.',
      gulaGram: 18,
      natriumMg: 15
    },
    {
      aliases: ['yupi', 'permen gummy', 'permen kenyal'],
      namaResmi: 'Permen Lunak Jeli Gula',
      komposisiDefault: 'Sirup glukosa, gula, air, gelatin sapi, pengatur keasaman asam sitrat, perisa sintetik buah, pewarna merah allura CI 16035, tartrazin CI 19140.',
      gulaGram: 14,
      natriumMg: 10
    },
    {
      aliases: ['fitbar', 'snack bar oat'],
      namaResmi: 'Snack Bar Multigrain Oat',
      komposisiDefault: 'Oat, rice crispy, kismis, gula, minyak nabati, inulin, kalsium karbonat, lesitin kedelai, vitamin A, B12, C.',
      gulaGram: 6,
      natriumMg: 75
    }
  ]
};
