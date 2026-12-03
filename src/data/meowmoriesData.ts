export type ProductCategory = 'Semua' | 'Birthday' | 'City' | 'Game' | 'Music' | 'University';

export interface Product {
  id: string;
  name: string;
  category: Exclude<ProductCategory, 'Semua'>;
  price: number;
  frames: string;
  sizes: string;
  lynkUrl: string;
  image: string;
  accentHex: string;
  bestSeller?: boolean;
  description: string;
}

export interface Article {
  id: string;
  category: string;
  author: string;
  date: string;
  readTime: string;
  title: string;
  excerpt: string;
  coverImage: string;
  body: string[];
}

export interface Testimonial {
  quote: string;
  author: string;
  city: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const WHATSAPP_NUMBER = '628817609021';
export const LYNK_ID_URL = 'https://lynk.id/meowmories';
export const INSTAGRAM_URL = 'https://www.instagram.com/meow_moriesss?evlk=MWpiZ21hZTRoZHRhZQ==';
export const TIKTOK_URL = 'https://www.tiktok.com/@meowmorissss?_r=1&_t=ZS-9BiQNmDF6G2';
export const NAV_SECTIONS = ['home', 'shop', 'blog', 'help', 'contact'] as const;
export type NavSectionId = (typeof NAV_SECTIONS)[number];

export const STUDIO_IMAGES = {
  hero: '/src/assets/images/hero_photostrip_studio_1795444939268.jpg',
  canvaDesk: '/src/assets/images/experience_canva_edit_1795444938986.jpg',
  printCutter: '/src/assets/images/experience_print_cutter_1795444939582.jpg',
  customEvents: '/src/assets/images/venue_custom_events_1795444939746.jpg',
  blogPose: '/src/assets/images/blog_pose_tips_1795448593711.jpg',
  blogTemplates: '/src/assets/images/blog_template_showcase_1795448593509.jpg',
  blogGift: '/src/assets/images/blog_article_gift_1795681420080.jpg',
  blogMemories: '/src/assets/images/blog_article_memories_1795681420599.jpg',
  blogCanva: '/src/assets/images/blog_article_canva_1795681420915.jpg',
  helpHeader: '/src/assets/images/help_header_atelier_1795646495239.jpg',
  contactHeader: '/src/assets/images/contact_header_atelier_1795660964924.jpg',
  contactBanner: '/src/assets/images/contact_banner_atelier_1795660965544.jpg',
  videoPoster: '/src/assets/images/photobooth_friends_poster.jpg',
  photoboothVideo: '/src/assets/videos/photobooth_friends_happy.mp4',
};

export const CATEGORIES: ProductCategory[] = [
  'Semua',
  'Birthday',
  'City',
  'Game',
  'Music',
  'University',
];

export function formatRupiah(amount: number): string {
  return 'Rp' + Number(amount).toLocaleString('id-ID');
}

export const PRODUCTS: Product[] = [
  {
    id: 'birthday-maroon',
    name: 'Birthday Maroon',
    category: 'Birthday',
    price: 5000,
    frames: '4 Foto',
    sizes: '2×6 inch & 4R Siap Cetak',
    lynkUrl: 'https://lynk.id/meowmories/p4x1ro6qqmyn',
    image: 'https://i.ibb.co.com/C52VtLj8/Birthday-Maroon.jpg',
    accentHex: '#4a6145',
    bestSeller: true,
    description:
      'Template photostrip ulang tahun bernuansa maroon elegan yang hangat dan berkelas. Cocok untuk momen dinner dan kado sahabat.',
  },
  {
    id: 'city-soerakarta',
    name: 'City Soerakarta',
    category: 'City',
    price: 7000,
    frames: '4 Foto',
    sizes: '2×6 inch & 4R Siap Cetak',
    lynkUrl: 'https://lynk.id/meowmories/69301n69rlq6',
    image: 'https://i.ibb.co.com/dsyWWTT1/City-Soerakarta.jpg',
    accentHex: '#5f7a58',
    bestSeller: true,
    description:
      'Perpaduan palet krem klasik dengan tipografi khas Kota Surakarta. Pas untuk menyimpan kenangan jalan-jalan sore.',
  },
  {
    id: 'game-roblox',
    name: 'Game Roblox',
    category: 'Game',
    price: 5000,
    frames: '4 Foto',
    sizes: '2×6 inch & 4R Siap Cetak',
    lynkUrl: 'https://lynk.id/meowmories/r32724zw3442',
    image: 'https://i.ibb.co.com/wNKDd9hz/Game-Roblox.jpg',
    accentHex: '#1f2d1f',
    description:
      'Terinspirasi dari dunia avatar Roblox yang playful dengan bingkai bersih dan aksen UI game minimalis untuk foto mabar.',
  },
  {
    id: 'music-about-you',
    name: 'Music About You',
    category: 'Music',
    price: 5000,
    frames: '4 Foto',
    sizes: '2×6 inch & 4R Siap Cetak',
    lynkUrl: 'https://lynk.id/meowmories/r48jvjo62569',
    image: 'https://i.ibb.co.com/hJz09yfK/Music-About-You.jpg',
    accentHex: '#1f2d1f',
    bestSeller: true,
    description:
      'Bingkai bergaya lirik dan sampul album bernuansa nostalgia. Sangat menawan untuk potret hitam-putih maupun momen konser.',
  },
  {
    id: 'music-back-to-friends',
    name: 'Music Back to Friends',
    category: 'Music',
    price: 5000,
    frames: '3 Foto',
    sizes: '2×6 inch & 4R Siap Cetak',
    lynkUrl: 'https://lynk.id/meowmories/020gnv5qyen4',
    image: 'https://i.ibb.co.com/23ZqZXF7/Music-Back-to-Friends.jpg',
    accentHex: '#4a6145',
    description:
      'Terinspirasi dari nuansa lagu favorit dengan tata letak bersih dan sentuhan editorial untuk mengabadikan momen hangout.',
  },
  {
    id: 'music-peradaban',
    name: 'Music Peradaban',
    category: 'Music',
    price: 4000,
    frames: '4 Foto',
    sizes: '2×6 inch & 4R Siap Cetak',
    lynkUrl: 'https://lynk.id/meowmories/n383qgqrrv8z',
    image: 'https://i.ibb.co.com/tpZ1qVQF/Music-Peradaban.jpg',
    accentHex: '#5f7a58',
    description:
      'Template photostrip edisi musik dengan karakter tipografi tegas dan nuansa panggung yang estetik.',
  },
  {
    id: 'university-airlangga',
    name: 'University Airlangga',
    category: 'University',
    price: 5000,
    frames: '4 Foto',
    sizes: '2×6 inch & 4R Siap Cetak',
    lynkUrl: 'https://lynk.id/meowmories/og9m6lg6q2wy',
    image: 'https://i.ibb.co.com/R4Z9gD25/University-Airlangga.jpg',
    accentHex: '#1f2d1f',
    description:
      'Desain photostrip edisi Universitas Airlangga yang rapi dan elegan untuk momen wisuda dan sidang skripsi.',
  },
  {
    id: 'university-diponegoro',
    name: 'University Diponegoro',
    category: 'University',
    price: 5000,
    frames: '4 Foto',
    sizes: '2×6 inch & 4R Siap Cetak',
    lynkUrl: 'https://lynk.id/meowmories/9dy7769v83z2',
    image: 'https://i.ibb.co.com/LhDps0hh/University-Diponegoro.jpg',
    accentHex: '#4a6145',
    description:
      'Template photostrip edisi Universitas Diponegoro dengan sentuhan editorial kampus klasik untuk kelulusan.',
  },
  {
    id: 'university-gadjah-mada',
    name: 'University Gadjah Mada',
    category: 'University',
    price: 5000,
    frames: '4 Foto',
    sizes: '2×6 inch & 4R Siap Cetak',
    lynkUrl: 'https://lynk.id/meowmories/929k99p88yx8',
    image: 'https://i.ibb.co.com/3y4RpnDd/University-Gadjah-Mada.jpg',
    accentHex: '#5f7a58',
    bestSeller: true,
    description:
      'Desain photostrip bernuansa Universitas Gadjah Mada yang hangat dan prestisius untuk kenang-kenangan wisuda dan KKN.',
  },
  {
    id: 'university-indonesia',
    name: 'University Indonesia',
    category: 'University',
    price: 5000,
    frames: '4 Foto',
    sizes: '2×6 inch & 4R Siap Cetak',
    lynkUrl: 'https://lynk.id/meowmories/zg276m6mvj5d',
    image: 'https://i.ibb.co.com/dJsjkpr0/Univesity-Indonesia.jpg',
    accentHex: '#1f2d1f',
    description:
      'Template edisi Universitas Indonesia dengan tata letak bersih dan ruang teks fakultas serta tahun kelulusan.',
  },
  {
    id: 'university-sebelas-maret',
    name: 'University Sebelas Maret',
    category: 'University',
    price: 5000,
    frames: '4 Foto',
    sizes: '2×6 inch & 4R Siap Cetak',
    lynkUrl: 'https://lynk.id/meowmories/n0rlqglqqq7q',
    image: 'https://i.ibb.co.com/zV2MY6Sv/University-Sebelas-Maret.jpg',
    accentHex: '#4a6145',
    description:
      'Bingkai photostrip edisi Universitas Sebelas Maret yang estetik dan mudah diedit di Canva Gratis untuk foto wisuda.',
  },
  {
    id: 'university-state-yogyakarta',
    name: 'University State Yogyakarta',
    category: 'University',
    price: 5000,
    frames: '4 Foto',
    sizes: '2×6 inch & 4R Siap Cetak',
    lynkUrl: 'https://lynk.id/meowmories/nzr845wj8yp7',
    image: 'https://i.ibb.co.com/gMKQHr7k/University-State-Yogyakarta.jpg',
    accentHex: '#5f7a58',
    description:
      'Template photostrip edisi Universitas Negeri Yogyakarta bergaya minimalis modern untuk menyimpan momen kampus.',
  },
];

export const ARTICLES: Article[] = [
  {
    id: 'custom-photostrip-kado-spesial',
    category: 'Rekomendasi Kado',
    author: 'Admin',
    date: '15 Oktober 2026',
    readTime: '4 menit baca',
    title: 'Bingung Cari Kado Spesial? Custom Photostrip Bisa Jadi Jawaban Paling Manis!',
    excerpt:
      'Mencari kado yang berkesan untuk orang tersayang sering kali terasa membingungkan. Hadiah photostrip personal hadir sebagai kenangan manis yang hangat.',
    coverImage: STUDIO_IMAGES.blogGift,
    body: [
      'Mencari kado yang berkesan untuk orang tersayang sering kali menjadi tantangan tersendiri. Alih-alih membeli barang bermerek yang mudah terlupakan, kado bernuansa personal yang merangkum kenangan bersama justru memiliki nilai emosional jauh lebih mendalam.',
      'Custom photostrip hadir sebagai solusi kado manis untuk ulang tahun, wisuda, maupun hari jadi. Dengan menggabungkan 3 hingga 4 foto kebersamaan terbaik ke dalam bingkai editorial yang rapi, hadiah sederhana ini terasa sangat intim dan dipikirkan dengan tulus.',
      'Agar tampilannya semakin istimewa, kamu bisa memilih template bernuansa hangat seperti Birthday Maroon atau edisi University yang sesuai dengan almamater sahabatmu. Cukup unggah foto ke link Canva Gratis, tambahkan tanggal spesial dan pesan singkat di bagian bawah strip, lalu cetak di kertas foto 4R bertekstur matte.',
      'Terakhir, selipkan dua lembar photostrip cetak ke dalam amplop kraft atau amplop gading yang diikat pita tipis. Kado ini tidak hanya mudah dibawa dan diselipkan di dompet maupun casing HP, tetapi juga menjadi pengingat nyata atas setiap tawa yang pernah kalian bagi.',
    ],
  },
  {
    id: 'lima-ide-pose-photostrip',
    category: 'Photography Tips',
    author: 'Admin',
    date: '15 Oktober 2026',
    readTime: '4 menit baca',
    title: 'Anti Mati Gaya! 5 Ide Pose Seru untuk Mengisi Photostrip Kamu',
    excerpt:
      'Sudah punya template photostrip lucu dari MEOWMORIES tapi sering kehabisan gaya di depan kamera? Simak lima kombinasi pose natural berikut ini.',
    coverImage: STUDIO_IMAGES.blogPose,
    body: [
      'Sudah punya template photostrip estetik dari MEOWMORIES, tetapi sering tiba-tiba kehabisan gaya saat berfoto? Kunci utama photostrip 4 frame yang terlihat hidup adalah variasi ritme antar kotak foto, bukan memasang senyum yang sama berulang kali.',
      'Pertama, mulai dengan pose klasik menghadap kamera secara santai untuk membangun titik fokus di frame pembuka. Kedua, coba gaya saling menoleh atau tertawa candid bersama pasangan maupun sahabat agar terasa lebih spontan.',
      'Ketiga, gunakan properti kecil yang ada di sekitar seperti cangkir kopi, kacamata hitam, buket bunga kecil, atau topi agar tangan tidak terasa kaku. Keempat, ambil pose close-up setengah wajah atau pose peace sign sederhana yang memberi variasi jarak bidik.',
      'Terakhir, pastikan pencahayaan datang dari depan secara merata seperti cahaya jendela pagi atau lampu lembut kafe. Dengan komposisi foto yang bervariasi, keempat frame di dalam template photostripmu akan terlihat seperti cerita visual yang utuh dan natural.',
    ],
  },
  {
    id: 'alasan-photostrip-menyimpan-kenangan',
    category: 'Cerita & Kenangan',
    author: 'Admin',
    date: '15 Oktober 2026',
    readTime: '3 menit baca',
    title: 'Bukan Sekadar Foto, Ini Alasan Photostrip Jadi Cara Manis Menyimpan Kenangan',
    excerpt:
      'Di tengah ribuan foto yang menumpuk di galeri ponsel, mencetak momen favorit dalam bentuk photostrip membuat kenangan terasa jauh lebih nyata.',
    coverImage: STUDIO_IMAGES.blogMemories,
    body: [
      'Pernahkah kamu menggulir galeri ponsel lalu menyadari ada ribuan foto yang menumpuk dan jarang sekali dilihat kembali? Di era serba digital, momen berharga sering kali hanya tersimpan di dalam folder tanpa pernah benar-benar dinikmati.',
      'Photostrip mengubah kebiasaan tersebut dengan merangkum satu momen utuh ke dalam empat potongan gambar berurutan. Format vertikal 2×6 inch yang ringkas membuat kita terdorong memilih hanya foto-foto terbaik yang paling menggambarkan suasana hati saat itu.',
      'Saat dicetak di atas kertas foto berkualitas, photostrip dapat ditempel di meja belajar, dijadikan pembatas buku, atau diselipkan di balik casing ponsel bening. Setiap kali meliriknya, kenangan tentang tawa, tempat, dan lagu yang mengiringi hari tersebut langsung kembali hidup.',
      'Itulah alasan mengapa MEOWMORIES merancang template dengan tata letak editorial yang bersih dan tak lekang oleh waktu—agar lima atau sepuluh tahun lagi, lembaran photostripmu tetap terasa indah untuk dipandang.',
    ],
  },
  {
    id: 'rekomendasi-template-sesuai-momen',
    category: 'Katalog & Template',
    author: 'Admin',
    date: '15 Oktober 2026',
    readTime: '4 menit baca',
    title: 'Jangan Asal Pilih, Ini Rekomendasi Template Meowmories Sesuai Momen Spesialmu',
    excerpt:
      'Setiap momen memiliki warna dan emosi tersendiri. Kenali seri template MEOWMORIES mulai dari edisi Music, City, Game, hingga University.',
    coverImage: STUDIO_IMAGES.blogTemplates,
    body: [
      'Setiap momen yang kita jalani memiliki nuansa dan cerita yang berbeda. Memilih bingkai photostrip yang selaras dengan suasana foto akan membuat hasil cetaknya terlihat jauh lebih menyatu dan berkarakter.',
      'Untuk momen ulang tahun atau makan malam spesial, seri Birthday Maroon menghadirkan tone merah marun hangat yang elegan. Sementara jika kamu ingin mengabadikan jalan-jalan sore atau kencan santai di kota, seri City Soerakarta hadir dengan palet krem klasik yang menawan.',
      'Bagi pecinta musik dan suasana konser, seri Music About You, Music Back to Friends, serta Music Peradaban dirancang dengan tipografi terinspirasi sampul album. Dan untuk momen mabar seru bareng teman, seri Game Roblox membawa aksen UI permainan yang playful.',
      'Sedangkan bagi mahasiswa yang sedang merayakan sidang skripsi maupun wisuda, koleksi lengkap seri University (UGM, UI, UNAIR, UNDIP, UNS, dan UNY) siap mengabadikan toga dan momen kampusmu dengan rapi.',
    ],
  },
  {
    id: 'rahasia-photostrip-estetik-pakai-canva',
    category: 'Tips & Tutorial',
    author: 'Admin',
    date: '15 Oktober 2026',
    readTime: '5 menit baca',
    title: 'Rahasia Bikin Photostrip Estetik dan Unik Cuma Pakai Canva!',
    excerpt:
      'Ingin punya photostrip ala studio foto namun bingung mulai mendesainnya? Pelajari cara cepat mengedit dan mencetak dengan Canva Gratis di sini.',
    coverImage: STUDIO_IMAGES.blogCanva,
    body: [
      'Ingin memiliki photostrip rapi ala studio foto tetapi terkendala waktu atau tidak terbiasa memakai aplikasi desain rumit? Dengan template siap pakai dari MEOWMORIES, seluruh proses edit bisa diselesaikan dalam lima menit hanya menggunakan akun Canva Gratis.',
      'Langkah pertama, buka tautan template yang kamu terima melalui aplikasi Canva di ponsel atau browser laptop. Klik tombol gunakan template agar salinannya tersimpan permanen di akun pribadimu dan dapat dipakai berulang kali.',
      'Langkah kedua, unggah foto terbaikmu lalu seret langsung ke dalam frame yang tersedia. Agar tone warna keempat foto menyatu dengan bingkai, buka menu Edit Foto lalu samakan sedikit tingkat kecerahan dan kehangatan warna pada setiap foto.',
      'Langkah terakhir, unduh desain dalam format PDF Cetak atau PNG resolusi tinggi. Gunakan lembar ukuran 4R yang sudah berisi dua strip berdampingan lengkap dengan garis bantu potong tipis, lalu cetak pada kertas foto satin atau matte minimal 230 gsm agar hasilnya tajam tanpa bekas sidik jari.',
    ],
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      '“Beneran 5 menit langsung jadi di HP pakai Canva Gratis! Aku pakai seri Birthday Maroon untuk kado ulang tahun sahabat, pas dicetak ukuran 4R hasilnya tajam banget seperti dari photobooth mall.”',
    author: 'Alya Rahma',
    city: 'Surakarta',
  },
  {
    quote:
      '“Pesan template custom untuk photobooth lamaran kami. Adminnya responsif, revisi warna cepat, dan tamu-tamu suka banget sama hasil photostrip-nya yang estetik dan rapi.”',
    author: 'Dimas & Clara',
    city: 'Bandung',
  },
  {
    quote:
      '“Seri Music About You sama City Soerakarta jadi favoritku. Suka banget karena margin dan garis potongnya sudah disiapin presisi, jadi pas digunting sendiri di rumah nggak pernah miring.”',
    author: 'Salsa Widya',
    city: 'Sukoharjo',
  },
];

export const FAQS: FaqItem[] = [
  {
    question: 'Apa itu Meowmories?',
    answer:
      'Meowmories adalah studio kreatif penyedia template photostrip digital siap pakai untuk Canva Gratis serta layanan desain bingkai acara khusus (custom design). Seluruh template dirancang presisi dalam ukuran 2×6 inch dan lembar siap cetak 4R agar kenanganmu tampil rapi seperti hasil photobooth studio.',
  },
  {
    question: 'Apakah saya harus berlangganan Canva Pro untuk menggunakan template Meowmories?',
    answer:
      'Tidak perlu. 100% template Meowmories dirancang menggunakan elemen, frame, dan tipografi gratis di Canva. Kamu cukup memakai akun Canva Free di HP maupun browser laptop untuk mengedit dan mengunduh hasil tajam tanpa watermark.',
  },
  {
    question: 'Bagaimana cara saya mendapatkan file setelah melakukan pembayaran?',
    answer:
      'Setelah pembayaran terkonfirmasi melalui Lynk.id atau WhatsApp admin, tautan akses template Canva beserta panduan singkat cara edit dan cetak langsung dikirimkan secara instan ke email atau WhatsApp kamu dalam hitungan menit.',
  },
  {
    question: 'Apakah Meowmories melayani cetak fisik photostrip?',
    answer:
      'Saat ini Meowmories fokus menyediakan produk digital berupa tautan template Canva siap edit dan siap cetak. Namun setiap paket sudah disertai tata letak lembar 4R (isi 2 strip) lengkap dengan garis bantu potong tipis agar mudah dicetak sendiri di rumah maupun di tempat print terdekat.',
  },
  {
    question: 'Bisakah saya memesan desain khusus (Custom Design)?',
    answer:
      'Bisa sekali! Meowmories melayani pemesanan desain khusus untuk acara pernikahan, ulang tahun, wisuda, lamaran, reuni, maupun aktivasi brand. Kamu bebas menentukan tema warna, judul acara, tanggal, hingga menyematkan logo atau monogram khusus.',
  },
  {
    question: 'Berapa lama proses pengerjaan untuk Custom Design?',
    answer:
      'Estimasi pengerjaan Custom Design adalah 1–2 hari kerja setelah detail konsep, tema warna, dan referensi dikirimkan melalui WhatsApp admin. Proses ini sudah termasuk revisi minor agar hasil bingkai benar-benar serasi dengan acaramu.',
  },
  {
    question: 'Pembayaran bisa dilakukan melalui apa saja?',
    answer:
      'Pembayaran dapat dilakukan dengan praktis melalui QRIS, transfer bank, maupun e-wallet yang tersedia di halaman checkout Lynk.id atau konfirmasi langsung dengan admin melalui WhatsApp resmi Meowmories.',
  },
  {
    question: 'Apakah ada batasan berapa kali saya bisa menggunakan template yang sudah dibeli?',
    answer:
      'Tidak ada batasan. Begitu kamu membuka tautan dan menyimpan salinan template ke akun Canva pribadimu, template tersebut menjadi milikmu seumur hidup dan dapat diduplikasi berulang kali untuk berbagai foto dan momen personalmu.',
  },
  {
    question: 'Apa yang harus saya lakukan jika tautan template Canva tidak bisa dibuka?',
    answer:
      'Pastikan kamu sudah masuk ke akun Canva terlebih dahulu melalui browser Chrome/Safari atau aplikasi Canva versi terbaru. Jika kendala masih berlanjut, hubungi admin via WhatsApp atau email meowmories@gmail.com dengan menyertakan bukti transaksi agar tautan baru segera dikirimkan.',
  },
];
