export const ASSETS = {
  logo: '/assets/8fa4c2975ef2ff54ddf102a6ec77d66a.svg',
  pouchShadow: '/assets/8ba88fbe342f8f49c23a53cde01b41fd.webp',
  pouchOrangeLg: '/assets/57787865736a9fac212ce71e0511de72.webp',
  pouchGreenLg: '/assets/8d555863f13fab9a21bfd10d525b12ac.webp',
  pouchBlueLg: '/assets/eaa57563301e230c7dab8244557307e3.webp',
  pouchOrangeSm: '/assets/8abcd1674d1424170a05b7f206f1ff24.webp',
  pouchGreenSm: '/assets/423db2a20b8afa691e78cffbd3619ed2.webp',
  pouchRedesignSm: '/assets/f27bec879b0d2f7ea9046750771b6570.webp',
  pouchBlueSm: '/assets/f8c0b9ac361b097b353eee252dc3d027.webp',
};

export const NAV_LINKS = [
  { href: '#cara-kerja', label: 'Cara Kerja' },
  { href: '#harga', label: 'Harga' },
  { href: '#tentang', label: 'Tentang' },
  { href: '#suara', label: 'Tanggapan' },
  { href: '#faq', label: 'FAQ' },
];

export const CALC_CONFIG = {
  minPrice: 500,
  maxPrice: 10000,
  step: 500,
  defaultPrice: 2000,
  quantities: [100, 250, 500, 1000],
  defaultQty: 500,
  testingFee: 49000,
};

export const ROLE_TABS = [
  {
    key: 'umkm',
    label: 'UMKM',
    title: 'Cetak dengan yakin, bukan menebak',
    desc: 'Unggah 2 sampai 3 desain kemasan dan dapatkan Rapor Kemasan dari 30 calon pembeli muda dalam 24 jam.',
    cta: 'Daftar sebagai UMKM',
    points: [
      'Harga mulai Rp39.000 per uji, lebih murah dari salah cetak',
      'Tahu desain pemenang beserta alasannya',
      'Desain kalah? Pesan redesign lalu uji ulang',
    ],
  },
  {
    key: 'lembaga',
    label: 'Lembaga Pembina',
    title: 'Buktikan kemasan UMKM binaanmu makin disukai',
    desc: 'Untuk dinas, inkubator, atau program BUMN yang membantu UMKM memperbaiki kemasan. Cari tahu dari calon pembeli apakah hasilnya memang lebih baik.',
    cta: 'Daftar sebagai lembaga',
    points: [
      'Kemasan lama diuji dulu, lalu kemasan barunya diuji lagi',
      'Hasil semua UMKM dirangkum dalam satu laporan',
      'Rp3 juta untuk satu kelompok, hingga 30 UMKM (usulan)',
    ],
  },
  {
    key: 'panelis',
    label: 'Panelis',
    title: 'Suaramu menentukan produk lokal',
    desc: 'Jawab uji 1 sampai 2 menit dari ponsel dan kumpulkan poin yang bisa ditukar pulsa atau saldo.',
    cta: 'Daftar sebagai panelis',
    points: [
      'Untuk usia 18 tahun ke atas',
      'Poin hanya untuk jawaban yang valid',
      'Pelajar ikut lewat kerja sama sekolah dengan izin orang tua',
    ],
  },
  {
    key: 'desainer',
    label: 'Desainer',
    title: 'Dapat order dan bukti karya',
    desc: 'Terima order redesign dari UMKM yang desainnya kalah uji, lalu buktikan hasilmu lewat uji ulang.',
    cta: 'Daftar sebagai desainer',
    points: [
      'Menerima 80% dari nilai order',
      'Dana ditahan aman sampai UMKM menerima hasil',
      'Portofolio dengan bukti, misalnya “menang 70% di panel”',
    ],
  },
];

export const FEEDBACK_CARDS = [
  {
    num: '01',
    variant: 'b',
    letter: 'B',
    pref: 'Desain B',
    quoteBefore: '“Kelihatan lebih ',
    quoteBold: 'premium.',
    quoteAfter: '”',
    category: 'Terlihat premium',
    img: ASSETS.pouchBlueSm,
    alt: 'Mockup kemasan Desain B',
  },
  {
    num: '02',
    variant: 'b',
    letter: 'B',
    pref: 'Desain B',
    quoteBefore: '“Warna kraftnya terkesan ',
    quoteBold: 'alami dan sehat.',
    quoteAfter: '”',
    category: 'Kesan sehat dan alami',
    img: ASSETS.pouchBlueSm,
    alt: 'Mockup kemasan Desain B',
  },
  {
    num: '03',
    variant: 'a',
    letter: 'A',
    pref: 'Desain A',
    quoteBefore: '“',
    quoteBold: 'Warnanya mencolok,',
    quoteAfter: ' langsung kelihatan.”',
    category: 'Warna mencolok di rak',
    img: ASSETS.pouchOrangeSm,
    alt: 'Mockup kemasan Desain A',
  },
  {
    num: '04',
    variant: 'b',
    letter: 'B',
    pref: 'Desain B',
    quoteBefore: '“',
    quoteBold: 'Lebih elegan,',
    quoteAfter: ' cocok buat oleh-oleh.”',
    category: 'Terlihat premium',
    img: ASSETS.pouchBlueSm,
    alt: 'Mockup kemasan Desain B',
  },
  {
    num: '05',
    variant: 'a',
    letter: 'A',
    pref: 'Desain A',
    quoteBefore: '“Ada info pedas manis ',
    quoteBold: 'jadi tahu rasanya.',
    quoteAfter: '”',
    category: 'Menggugah selera',
    img: ASSETS.pouchOrangeSm,
    alt: 'Mockup kemasan Desain A',
  },
  {
    num: '06',
    variant: 'b',
    letter: 'B',
    pref: 'Desain B',
    quoteBefore: '“Nama produknya ',
    quoteBold: 'gampang dibaca.',
    quoteAfter: '”',
    category: 'Tulisan jelas dan rapi',
    img: ASSETS.pouchBlueSm,
    alt: 'Mockup kemasan Desain B',
  },
];

export const FAQS = [
  {
    q: 'Apa itu TesKemas?',
    a: 'TesKemas adalah platform untuk menguji desain kemasan dan mendapatkan feedback langsung dari panelis.',
  },
  {
    q: 'Siapa yang akan menilai desain saya?',
    a: 'Desain kamu akan dinilai oleh panelis yang berpartisipasi dalam pengujian di TesKemas.',
  },
  {
    q: 'Apakah hasil penilaiannya bisa dipercaya?',
    a: 'Setiap jawaban melalui proses validasi untuk memastikan hasil pengujian tetap relevan dan berkualitas.',
  },
  {
    q: 'Apa bedanya TesKemas dengan polling biasa?',
    a: 'TesKemas menawarkan pengujian desain yang lebih terstruktur dengan hasil feedback yang dapat dijadikan bahan pertimbangan.',
  },
  {
    q: 'Apakah desain saya aman di TesKemas?',
    a: 'Privasi desain mengikuti kebijakan dan pengaturan visibilitas yang berlaku di TesKemas. Hindari mengunggah desain yang bersifat rahasia.',
  },
];

export const HOW_STEPS = [
  {
    href: '#langkah-1',
    num: '01',
    title: 'Unggah Desain',
    desc: 'Pilih paket dan target pembelimu, lalu bayar.',
  },
  {
    href: '#langkah-2',
    num: '02',
    title: 'Pemilihan',
    desc: 'Pemilihan desain, beserta alasannya.',
  },
  {
    href: '#langkah-3',
    num: '03',
    title: 'Rangkuman',
    desc: 'AI akan mengelompokkan jawaban.',
  },
  {
    href: '#langkah-4',
    num: '04',
    title: 'Cetak atau Perbaiki',
    desc: 'Sudah cocok? Cetak. Belum? Perbaiki dulu.',
  },
  {
    href: '#langkah-5',
    num: '05',
    title: 'Redesign',
    desc: 'Desainer memperbaiki dari catatan panelis.',
  },
  {
    href: '#langkah-6',
    num: '06',
    title: 'Uji Ulang atau Terima',
    desc: 'Uji lagi desain barunya, atau terima.',
  },
];
