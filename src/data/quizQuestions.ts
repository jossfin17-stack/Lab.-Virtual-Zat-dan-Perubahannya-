import { QuizQuestion } from '../types';

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  // ================= 1. PILIHAN GANDA (1-10) =================
  {
    id: 'pg-1',
    type: 'pilihan_ganda',
    difficulty: 'mudah',
    question: 'Peristiwa berikut ini yang merupakan contoh perubahan fisika adalah...',
    options: [
      'A. Besi dipanaskan hingga membara dan berkarat',
      'B. Singkong difermentasi menjadi tape',
      'C. Es batu mencair menjadi air pada suhu kamar',
      'D. Kertas dibakar hingga menjadi abu hitam'
    ],
    correctAnswer: 'C. Es batu mencair menjadi air pada suhu kamar',
    explanation: 'Es mencair hanya mengalami perubahan wujud dari padat ke cair (H₂O). Tidak terbentuk zat baru dan perubahannya bersifat bolak-balik (reversible).'
  },
  {
    id: 'pg-2',
    type: 'pilihan_ganda',
    difficulty: 'mudah',
    question: 'Ciri utama yang membedakan perubahan kimia dari perubahan fisika adalah...',
    options: [
      'A. Terjadinya perubahan bentuk dan ukuran benda',
      'B. Terbentuknya zat baru dengan sifat kimia yang berbeda',
      'C. Perubahan wujud dari padat ke cair',
      'D. Zat dapat kembali dengan mudah ke wujud semula'
    ],
    correctAnswer: 'B. Terbentuknya zat baru dengan sifat kimia yang berbeda',
    explanation: 'Perubahan kimia selalu menghasilkan zat jenis baru (produk) dengan komposisi dan ikatan atom yang berbeda dari zat reaktan semula.'
  },
  {
    id: 'pg-3',
    type: 'pilihan_ganda',
    difficulty: 'mudah',
    question: 'Ketika kapur barus ditaruh di dalam lemari pakaian, lama-kelamaan akan habis. Peristiwa ini disebut...',
    options: [
      'A. Mengembun',
      'B. Menyublim',
      'C. Menguap',
      'D. Membeku'
    ],
    correctAnswer: 'B. Menyublim',
    explanation: 'Sublimasi adalah perubahan fisika wujud zat dari padat langsung menjadi gas tanpa melalui fase cair.'
  },
  {
    id: 'pg-4',
    type: 'pilihan_ganda',
    difficulty: 'sedang',
    question: 'Ketika asam cuka diteteskan ke atas serbuk soda kue, timbul buih gas yang melimpah. Gas yang dihasilkan adalah...',
    options: [
      'A. Gas Oksigen (O₂)',
      'B. Gas Hidrogen (H₂)',
      'C. Gas Karbon Dioksida (CO₂)',
      'D. Gas Nitrogen Dioksida (NO₂)'
    ],
    correctAnswer: 'C. Gas Karbon Dioksida (CO₂)',
    explanation: 'Reaksi antara asam asetat (cuka) dan natrium bikarbonat (soda kue) menghasilkan gas karbon dioksida (CO₂), air, dan natrium asetat.'
  },
  {
    id: 'pg-5',
    type: 'pilihan_ganda',
    difficulty: 'sedang',
    question: 'Berikut ini yang BUKAN merupakan indikator terjadinya perubahan kimia adalah...',
    options: [
      'A. Terjadinya perubahan warna yang permanen',
      'B. Munculnya endapan tak larut',
      'C. Terbentuknya gelembung gas baru',
      'D. Perubahan ukuran zat setelah dipotong gunting'
    ],
    correctAnswer: 'D. Perubahan ukuran zat setelah dipotong gunting',
    explanation: 'Memotong bahan hanya mengubah ukuran fisik (perubahan fisika), bukan menghasilkan reaksi kimia atau ikatan zat baru.'
  },
  {
    id: 'pg-6',
    type: 'pilihan_ganda',
    difficulty: 'sedang',
    question: 'Pada proses pembuatan garam dari air laut melalui tambak penguapan oleh sinar matahari, terjadi proses...',
    options: [
      'A. Perubahan kimia oksidasi ion natrium',
      'B. Perubahan fisika kristalisasi melalui penguapan air pelarut',
      'C. Perubahan kimia pembakaran natrium klorida',
      'D. Perubahan biokimia fermentasi mikroba laut'
    ],
    correctAnswer: 'B. Perubahan fisika kristalisasi melalui penguapan air pelarut',
    explanation: 'Air menguap ke udara karena panas matahari, menyisakan kristal NaCl (garam). Molekul garam tidak berubah identitas kimianya.'
  },
  {
    id: 'pg-7',
    type: 'pilihan_ganda',
    difficulty: 'sedang',
    question: 'Peristiwa menyalakan lilin melibatkan dua jenis perubahan sekaligus, yaitu...',
    options: [
      'A. Fisika (lilin meleleh) dan Kimia (sumbu dan parafin terbakar menghasilkan gas/arang)',
      'B. Hanya perubahan kimia pelepasan cahaya',
      'C. Hanya perubahan fisika pelelehan parafin',
      'D. Fisika (pembakaran gas) dan Kimia (peleburan padatan)'
    ],
    correctAnswer: 'A. Fisika (lilin meleleh) dan Kimia (sumbu dan parafin terbakar menghasilkan gas/arang)',
    explanation: 'Melelehnya lilin parafin adalah perubahan wujud (fisika), sedangkan pembakaran uap lilin dan sumbu dengan oksigen adalah perubahan kimia.'
  },
  {
    id: 'pg-8',
    type: 'pilihan_ganda',
    difficulty: 'sulit',
    question: 'Mengapa perkaratan pada pagar besi terjadi lebih cepat di daerah pantai dibandingkan di daerah pegunungan?',
    options: [
      'A. Karena di pantai banyak pasir yang mengikis permukaan besi',
      'B. Karena udara pantai mengandung uap air dan garam elektrolit yang mempercepat transfer elektron pada reaksi korosi',
      'C. Karena suhu di pantai lebih dingin sehingga besi membeku',
      'D. Karena sinar matahari pantai membakar atom besi secara spontan'
    ],
    correctAnswer: 'B. Karena udara pantai mengandung uap air dan garam elektrolit yang mempercepat transfer elektron pada reaksi korosi',
    explanation: 'Ion garam (NaCl) di udara pantai berfungsi sebagai larutan elektrolit yang mempercepat jalannya sel elektrokimia korosi pada logam besi.'
  },
  {
    id: 'pg-9',
    type: 'pilihan_ganda',
    difficulty: 'sulit',
    question: 'Pada saat susu segar ditambahkan perasan jeruk nipis atau asam cuka, susu menggumpal menjadi dadih. Fenomena ini merupakan perubahan kimia karena...',
    options: [
      'A. Air dalam susu membeku secara instan',
      'B. Terjadi denaturasi dan pengendapan permanen protein kasein akibat perubahan pH asam',
      'C. Gula laktosa menguap ke atmosfer',
      'D. Lemak susu meleleh karena suhu turun'
    ],
    correctAnswer: 'B. Terjadi denaturasi dan pengendapan permanen protein kasein akibat perubahan pH asam',
    explanation: 'Asam menetralkan muatan listrik molekul kasein sehingga protein saling menggumpal dan mengendap tak larut (perubahan kimia struktural ireversibel).'
  },
  {
    id: 'pg-10',
    type: 'pilihan_ganda',
    difficulty: 'sulit',
    question: 'Hukum Kekekalan Massa (Lavoisier) menyatakan bahwa dalam sistem tertutup:',
    options: [
      'A. Massa zat sebelum reaksi kimia selalu sama dengan massa zat sesudah reaksi',
      'B. Massa selalu berkurang pada perubahan kimia karena sebagian hilang menjadi energi panas',
      'C. Perubahan fisika menambah massa sedangkan perubahan kimia mengurangi massa',
      'D. Massa gas selalu diabaikan dalam reaksi kimia'
    ],
    correctAnswer: 'A. Massa zat sebelum reaksi kimia selalu sama dengan massa zat sesudah reaksi',
    explanation: 'Dalam sistem tertutup, atom tidak dapat diciptakan atau dimusnahkan, melainkan hanya tersusun ulang. Maka total massa zat reaktan = total massa produk.'
  },

  // ================= 2. BENAR / SALAH (11-16) =================
  {
    id: 'bs-1',
    type: 'benar_salah',
    difficulty: 'mudah',
    question: 'Melarutkan garam dapur ke dalam segelas air hangat termasuk perubahan kimia karena butiran garam menghilang dari pandangan mata.',
    correctAnswer: false,
    explanation: 'SALAH. Pelarutan garam adalah perubahan fisika. Sifat asin garam tetap ada dan garam dapat dipisahkan kembali jika airnya diuapkan (kristalisasi).'
  },
  {
    id: 'bs-2',
    type: 'benar_salah',
    difficulty: 'mudah',
    question: 'Pembakaran bensin di dalam silinder mesin sepeda motor menghasilkan gas buang CO, CO₂, dan uap air, yang merupakan contoh perubahan kimia.',
    correctAnswer: true,
    explanation: 'BENAR. Pembakaran hidrokarbon bensin dengan oksigen menghasilkan molekul zat baru dan melepaskan energi panas mekanik.'
  },
  {
    id: 'bs-3',
    type: 'benar_salah',
    difficulty: 'sedang',
    question: 'Kaca jendela yang pecah akibat terkena lemparan bola tergolong perubahan fisika karena tidak terbentuk zat kimia baru.',
    correctAnswer: true,
    explanation: 'BENAR. Pecahnya kaca hanya mengubah ukuran dan wujud geometri serpihan kaca tanpa mengubah ikatan senyawa silika (SiO₂).'
  },
  {
    id: 'bs-4',
    type: 'benar_salah',
    difficulty: 'sedang',
    question: 'Semua perubahan yang menghasilkan gelembung gas pasti merupakan perubahan fisika.',
    correctAnswer: false,
    explanation: 'SALAH. Pendidihan air memang fisika, namun gelembung gas pada pencampuran cuka + soda kue atau batu karbit + air adalah hasil reaksi kimia (pembentukan zat baru).'
  },
  {
    id: 'bs-5',
    type: 'benar_salah',
    difficulty: 'sulit',
    question: 'Fotosintesis pada tumbuhan hijau (CO₂ + H₂O + Cahaya → C₆H₁₂O₆ + O₂) merupakan contoh perubahan kimia endoterm.',
    correctAnswer: true,
    explanation: 'BENAR. Fotosintesis merombak karbon dioksida dan air menjadi glukosa dan oksigen (zat baru) dengan menyerap energi radiasi foton matahari.'
  },
  {
    id: 'bs-6',
    type: 'benar_salah',
    difficulty: 'sulit',
    question: 'Kawat tembaga yang dibengkokkan menjadi kumparan transformator mengalami perubahan kimia karena bentuknya berubah.',
    correctAnswer: false,
    explanation: 'SALAH. Pembengkokan kawat logam adalah deformasi mekanis (perubahan fisika). Susunan atom tembaga (Cu) dan sifat konduktivitas kimianya tidak berubah.'
  },

  // ================= 3. MENJODOHKAN (17-21) =================
  {
    id: 'match-1',
    type: 'menjodohkan',
    difficulty: 'mudah',
    question: 'Pasangkanlah peristiwa perubahan materi berikut dengan jenis perubahannya yang tepat!',
    pairs: [
      { left: 'Air membeku menjadi es di kulkas', right: 'Perubahan Fisika (Pembekuan)' },
      { left: 'Paku besi berkarat di udara lembap', right: 'Perubahan Kimia (Korosi/Oksidasi)' },
      { left: 'Kapur barus mengecil di lemari', right: 'Perubahan Fisika (Sublimasi)' },
      { left: 'Petasan meledak saat dinyalakan', right: 'Perubahan Kimia (Pembakaran Cepat)' }
    ],
    correctAnswer: {
      'Air membeku menjadi es di kulkas': 'Perubahan Fisika (Pembekuan)',
      'Paku besi berkarat di udara lembap': 'Perubahan Kimia (Korosi/Oksidasi)',
      'Kapur barus mengecil di lemari': 'Perubahan Fisika (Sublimasi)',
      'Petasan meledak saat dinyalakan': 'Perubahan Kimia (Pembakaran Cepat)'
    },
    explanation: 'Perubahan wujud (es, kapur barus) adalah perubahan fisika, sedangkan oksidasi besi dan ledakan mesiu petasan menghasilkan gas dan zat baru (perubahan kimia).'
  },
  {
    id: 'match-2',
    type: 'menjodohkan',
    difficulty: 'sedang',
    question: 'Pasangkan istilah perubahan wujud fisika dengan definisinya yang tepat!',
    pairs: [
      { left: 'Mencair (Melebur)', right: 'Perubahan wujud dari padat menjadi cair' },
      { left: 'Mengembun (Kondensasi)', right: 'Perubahan wujud dari gas menjadi cair' },
      { left: 'Menyublim', right: 'Perubahan wujud dari padat langsung menjadi gas' },
      { left: 'Mengkristal (Deposisi)', right: 'Perubahan wujud dari gas langsung menjadi padat' }
    ],
    correctAnswer: {
      'Mencair (Melebur)': 'Perubahan wujud dari padat menjadi cair',
      'Mengembun (Kondensasi)': 'Perubahan wujud dari gas menjadi cair',
      'Menyublim': 'Perubahan wujud dari padat langsung menjadi gas',
      'Mengkristal (Deposisi)': 'Perubahan wujud dari gas langsung menjadi padat'
    },
    explanation: 'Semua perubahan wujud di atas adalah perubahan fisika karena tidak menghasilkan zat baru dan dapat dikembalikan dengan memanipulasi kalor.'
  },
  {
    id: 'match-3',
    type: 'menjodohkan',
    difficulty: 'sedang',
    question: 'Pasangkanlah bukti/indikator reaksi kimia dengan contoh peristiwanya!',
    pairs: [
      { left: 'Terbentuk Gas', right: 'Campuran Asam Cuka + Soda Kue' },
      { left: 'Perubahan Warna', right: 'Daging Buah Apel Menjadi Cokelat' },
      { left: 'Terbentuk Endapan', right: 'Susu Ditambahkan Jeruk Asam' },
      { left: 'Pelepasan Cahaya & Kalor', right: 'Pembakaran Selembar Kertas' }
    ],
    correctAnswer: {
      'Terbentuk Gas': 'Campuran Asam Cuka + Soda Kue',
      'Perubahan Warna': 'Daging Buah Apel Menjadi Cokelat',
      'Terbentuk Endapan': 'Susu Ditambahkan Jeruk Asam',
      'Pelepasan Cahaya & Kalor': 'Pembakaran Selembar Kertas'
    },
    explanation: 'Indikator reaksi kimia meliputi timbulnya gas (CO₂), perubahan warna (melanin), endapan (kasein), dan emisi energi cahaya/panas.'
  },
  {
    id: 'match-4',
    type: 'menjodohkan',
    difficulty: 'sulit',
    question: 'Pasangkan penerapan teknologi di bidang IPAS / SMK berikut dengan jenis perubahannya!',
    pairs: [
      { left: 'Penyulingan (Distilasi) Minyak Bumi', right: 'Pemisahan Campuran Fisika berdasarkan Titik Didih' },
      { left: 'Pembuatan Bioetanol dari Fermentasi Tetes Tebu', right: 'Perubahan Kimia Biokatalisis oleh Ragi' },
      { left: 'Pengelasan Logam dengan Gas Asetilena', right: 'Perubahan Kimia Pembakaran Eksoterm Tinggi' },
      { left: 'Pembubutan Poros Logam Mesin', right: 'Perubahan Fisika Mekanik Bentuk & Dimensi' }
    ],
    correctAnswer: {
      'Penyulingan (Distilasi) Minyak Bumi': 'Pemisahan Campuran Fisika berdasarkan Titik Didih',
      'Pembuatan Bioetanol dari Fermentasi Tetes Tebu': 'Perubahan Kimia Biokatalisis oleh Ragi',
      'Pengelasan Logam dengan Gas Asetilena': 'Perubahan Kimia Pembakaran Eksoterm Tinggi',
      'Pembubutan Poros Logam Mesin': 'Perubahan Fisika Mekanik Bentuk & Dimensi'
    },
    explanation: 'Distilasi dan pembubutan adalah proses fisika, sedangkan fermentasi alkohol dan pembakaran las asetilena adalah reaksi kimia.'
  },
  {
    id: 'match-5',
    type: 'menjodohkan',
    difficulty: 'sulit',
    question: 'Pasangkan perlakuan laboratorium dengan pengaruhnya pada materi!',
    pairs: [
      { left: 'Pemanasan Es (0°C ke 25°C)', right: 'Meningkatkan energi kinetik molekul H₂O hingga melebur' },
      { left: 'Pemanasan Protein Telur (>65°C)', right: 'Mendenaturasi ikatan peptida membentuk jaringan padat baru' },
      { left: 'Pengadukan Larutan Gula', right: 'Mempercepat frekuensi tumbukan pelarut dengan solut' },
      { left: 'Paparan Oksigen pada Besi Basah', right: 'Mengoksidasi atom Fe menjadi ion Fe³⁺ (Karat)' }
    ],
    correctAnswer: {
      'Pemanasan Es (0°C ke 25°C)': 'Meningkatkan energi kinetik molekul H₂O hingga melebur',
      'Pemanasan Protein Telur (>65°C)': 'Mendenaturasi ikatan peptida membentuk jaringan padat baru',
      'Pengadukan Larutan Gula': 'Mempercepat frekuensi tumbukan pelarut dengan solut',
      'Paparan Oksigen pada Besi Basah': 'Mengoksidasi atom Fe menjadi ion Fe³⁺ (Karat)'
    },
    explanation: 'Setiap perlakuan laboratorium memicu respons termal, kinetik, atau kimiawi spesifik pada partikel penyusun materi.'
  },

  // ================= 4. ISIAN SINGKAT (22-25) =================
  {
    id: 'isian-1',
    type: 'isian',
    difficulty: 'mudah',
    question: 'Sebutkan jenis perubahan materi yang TIDAK menghasilkan zat baru dan sifat perubahannya dapat dibalik (reversible)!',
    correctAnswer: 'Perubahan Fisika',
    acceptableKeywords: ['fisika', 'perubahan fisika', 'fisik'],
    explanation: 'Perubahan fisika adalah perubahan materi yang tidak menghasilkan zat baru, hanya melibatkan wujud, bentuk, atau ukuran.'
  },
  {
    id: 'isian-2',
    type: 'isian',
    difficulty: 'sedang',
    question: 'Reaksi kimia antara paku besi dengan oksigen dan air menghasilkan lapisan cokelat kemerahan rapuh yang disebut...',
    correctAnswer: 'Karat',
    acceptableKeywords: ['karat', 'karat besi', 'korosi', 'fe2o3', 'besi oksida', 'rust'],
    explanation: 'Karat besi atau senyawa Besi(III) Oksida Terhidrasi (Fe₂O₃·xH₂O) terbentuk dari reaksi korosi elektrokimia.'
  },
  {
    id: 'isian-3',
    type: 'isian',
    difficulty: 'sedang',
    question: 'Peristiwa perubahan wujud zat dari cair menjadi gas akibat penyerapan kalor disebut penguapan atau...',
    correctAnswer: 'Evaporasi',
    acceptableKeywords: ['evaporasi', 'menguap', 'pendidihan', 'vaporisasi'],
    explanation: 'Evaporasi atau penguapan adalah proses perubahan wujud molekul cairan menjadi molekul gas.'
  },
  {
    id: 'isian-4',
    type: 'isian',
    difficulty: 'sulit',
    question: 'Reaksi kimia yang MELEPASKAN energi kalor ke lingkungan sekitar (seperti pada pembakaran lilin dan kayu) disebut reaksi...',
    correctAnswer: 'Eksoterm',
    acceptableKeywords: ['eksoterm', 'eksotermik', 'exothermic'],
    explanation: 'Reaksi eksoterm adalah reaksi kimia yang membebaskan kalor, ditandai dengan naiknya suhu lingkungan.'
  },

  // ================= 5. KLASIFIKASI DRAG & DROP (26-30) =================
  {
    id: 'klas-1',
    type: 'klasifikasi',
    difficulty: 'mudah',
    question: 'Kelompokkan contoh-contoh perubahan berikut ke dalam kategori PERUBAHAN FISIKA atau PERUBAHAN KIMIA!',
    itemsToClassify: [
      { text: 'Es batu mencair', correctCategory: 'fisika' },
      { text: 'Air membeku di freezer', correctCategory: 'fisika' },
      { text: 'Kertas digunting kecil-kecil', correctCategory: 'fisika' },
      { text: 'Kertas dibakar menjadi abu', correctCategory: 'kimia' },
      { text: 'Paku besi berkarat', correctCategory: 'kimia' },
      { text: 'Telur digoreng matang', correctCategory: 'kimia' }
    ],
    correctAnswer: 'Klasifikasi Sesuai Kategori',
    explanation: 'Es mencair, air membeku, dan kertas digunting tidak menghasilkan zat baru (Fisika). Kertas dibakar, besi berkarat, dan telur digoreng menghasilkan zat baru (Kimia).'
  },
  {
    id: 'klas-2',
    type: 'klasifikasi',
    difficulty: 'sedang',
    question: 'Kelompokkan peristiwa dalam industri dan dapur berikut ke dalam Fisika atau Kimia!',
    itemsToClassify: [
      { text: 'Gula pasir dilarutkan dalam teh', correctCategory: 'fisika' },
      { text: 'Lilin parafin meleleh', correctCategory: 'fisika' },
      { text: 'Beras ditumbuk menjadi tepung halus', correctCategory: 'fisika' },
      { text: 'Singkong difermentasi menjadi tape', correctCategory: 'kimia' },
      { text: 'Kayu dibakar menjadi arang', correctCategory: 'kimia' },
      { text: 'Susu segar menjadi basi dan masam', correctCategory: 'kimia' }
    ],
    correctAnswer: 'Klasifikasi Sesuai Kategori',
    explanation: 'Pelarutan, pelelehan, dan penumbukan adalah perubahan fisika. Fermentasi ragi, pembakaran kayu, dan pembusukan susu adalah perubahan kimia.'
  },
  {
    id: 'klas-3',
    type: 'klasifikasi',
    difficulty: 'sedang',
    question: 'Kelompokkan peristiwa perubahan zat berikut!',
    itemsToClassify: [
      { text: 'Uap air mengembun di pagi hari', correctCategory: 'fisika' },
      { text: 'Kapur barus menyublim di lemari', correctCategory: 'fisika' },
      { text: 'Logam emas ditempa jadi cincin', correctCategory: 'fisika' },
      { text: 'Kembang api meledak berwarna-warni', correctCategory: 'kimia' },
      { text: 'Daging sapi dipanggang', correctCategory: 'kimia' },
      { text: 'Baterai smartphone saat digunakan (debit arus)', correctCategory: 'kimia' }
    ],
    correctAnswer: 'Klasifikasi Sesuai Kategori',
    explanation: 'Kondensasi, sublimasi, dan penempaan bentuk adalah fisika. Reaksi nyala piroteknik, pemanggangan protein Maillard, dan reaksi elektrokimia baterai adalah kimia.'
  },
  {
    id: 'klas-4',
    type: 'klasifikasi',
    difficulty: 'sulit',
    question: 'Kelompokkan proses kimia dan fisika tingkat lanjut ini!',
    itemsToClassify: [
      { text: 'Pemisahan alkohol dengan distilasi bertingkat', correctCategory: 'fisika' },
      { text: 'Pengendapan garam dapur dari air laut', correctCategory: 'fisika' },
      { text: 'Filtrasi kopi menggunakan kertas saring', correctCategory: 'fisika' },
      { text: 'Elektrolisis air menghasilkan gas H₂ dan O₂', correctCategory: 'kimia' },
      { text: 'Pelapisan krom pada velg motor (Elektroplating)', correctCategory: 'kimia' },
      { text: 'Proses fotosintesis menghasilkan amilum', correctCategory: 'kimia' }
    ],
    correctAnswer: 'Klasifikasi Sesuai Kategori',
    explanation: 'Distilasi, kristalisasi, dan filtrasi adalah metode pemisahan campuran secara fisika. Elektrolisis, elektroplating, dan fotosintesis adalah reaksi kimia nyata.'
  },
  {
    id: 'klas-5',
    type: 'klasifikasi',
    difficulty: 'sulit',
    question: 'Tentukan kategori perubahan dari fenomena alam berikut!',
    itemsToClassify: [
      { text: 'Siklus air hujan (evaporasi dan presipitasi)', correctCategory: 'fisika' },
      { text: 'Terbentuknya batu stalaktit dari tetesan kapur', correctCategory: 'kimia' },
      { text: 'Pelapukan batuan oleh lumut (biokimia)', correctCategory: 'kimia' },
      { text: 'Pencairan gletser kutub akibat pemanasan global', correctCategory: 'fisika' },
      { text: 'Pembusukan daun gugur menjadi humus kompos', correctCategory: 'kimia' },
      { text: 'Pengikisan pasir pantai oleh ombak (abrasi mekanik)', correctCategory: 'fisika' }
    ],
    correctAnswer: 'Klasifikasi Sesuai Kategori',
    explanation: 'Siklus air, lelehan gletser, dan abrasi mekanis adalah fenomena fisika. Pembentukan stalaktit kalsium karbonat, pelapukan asam lumut, dan penguraian humus adalah proses kimia.'
  }
];
