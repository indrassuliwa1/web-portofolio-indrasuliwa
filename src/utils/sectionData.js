// ============================================================================
// PORTFOLIO CONTENT CONFIGURATION
// Edit data di bawah ini dengan mudah untuk mengganti informasi personal,
// daftar keahlian, proyek, pengalaman, maupun sertifikasi.
// ============================================================================

export const PERSONAL_INFO = {
  name: "Indra Suliwa",
  headline: "Indra Suliwa",
  role: "Full Stack Developer",
  shortRole: "Full Stack Developer",
  prologueQuote:
    "Setiap baris kode adalah lapisan kecil yang menyusun pengalaman besar—terasa hidup, hangat, dan bermakna.",
  subtitle:
    "Merancang dan membangun aplikasi web yang andal, mudah dipelihara, dan berorientasi pada manusia—memadukan ketelitian rekayasa perangkat lunak dengan rasa artistik menggunakan React, Laravel, dan Python.",
  location: "Bandung, Indonesia",
  availability: "Open for collaborations & roles",
  email: "indrasuliwa45@gmail.com",
  phone: "+62 895339559424",
  phoneRaw: "62895339559424",
  linkedin: "https://linkedin.com/in/indrasuliwa",
  github: "https://github.com/indrassuliwa1",
};

export const ABOUT_DATA = {
  chapterTitle: "Sebuah Perjalanan dari Rasa Ingin Tahu",
  bio: [
    "Lulusan S1 Teknik Informatika dari Universitas Islam Nusantara, Bandung. Perjalanan saya dimulai dari ketertarikan sederhana melihat bagaimana logika di balik layar mampu membentuk antarmuka yang menyentuh keseharian pengguna.",
    "Dari membangun antarmuka interaktif dengan React, merancang arsitektur layanan dengan Laravel dan database relasional, hingga mengeksplorasi Computer Vision serta keamanan siber—saya percaya perangkat lunak terbaik lahir dari keseimbangan antara struktur yang rapi dan empati pada pengguna.",
  ],
  focus: [
    "Frontend Craft — Antarmuka responsif, ekspresif, dan aksesibel dengan React",
    "Backend & Data — Arsitektur REST API dengan Laravel, PHP, MySQL & PostgreSQL",
    "Software Quality — Kode terstruktur, performa terukur, dan dokumentasi bersih",
  ],
  skills: [
    "React",
    "JavaScript",
    "Laravel",
    "PHP",
    "Python",
    "MySQL",
    "PostgreSQL",
    "HTML",
    "CSS",
  ],
  education: {
    campus: "Universitas Islam Nusantara",
    degree: "S1 Teknik Informatika",
    gpa: "3.83 / 4.00",
    location: "Bandung",
  },
};

export const SKILL_TOTEMS = [
  {
    id: "programming",
    actNumber: "I",
    title: "Programming Core",
    tagline: "Fondasi logika yang kuat.",
    color: "#2E5C3B",
    summary: "Fondasi bahasa pemrograman untuk logika aplikasi, otomasi, dan pemrosesan data.",
    items: ["JavaScript (ES6+)", "PHP", "Python", "SQL", "HTML5", "CSS3"],
  },
  {
    id: "frontend",
    actNumber: "II",
    title: "Frontend & Interactive UI",
    tagline: "Antarmuka yang terasa hidup.",
    color: "#3F7A49",
    summary: "Membangun antarmuka modern yang halus, responsif, dan ekspresif di berbagai layar.",
    items: ["React", "Tailwind CSS", "GSAP", "Vite", "Framer Motion", "Flutter"],
  },
  {
    id: "backend",
    actNumber: "III",
    title: "Backend & Database",
    tagline: "Arsitektur rapi di balik layar.",
    color: "#2F7057",
    summary: "Merancang layanan server, autentikasi, integrasi API, dan skema penyimpanan relasional.",
    items: ["Laravel", "RESTful API", "MySQL", "PostgreSQL", "Architecture MVC"],
  },
  {
    id: "ai-ml",
    actNumber: "IV",
    title: "AI, Vision & IoT",
    tagline: "Kecerdasan yang menyelesaikan masalah.",
    color: "#5C9455",
    summary: "Integrasi model kecerdasan buatan dan computer vision ke dalam produk aplikatif.",
    items: ["Computer Vision", "MobileNetV3", "BERTopic NLP", "AI Integration", "IoT Telemetry"],
  },
  {
    id: "security",
    actNumber: "V",
    title: "Cybersecurity & Quality",
    tagline: "Aman, bersih, dan bisa diandalkan.",
    color: "#3D7A66",
    summary: "Kesadaran keamanan aplikasi, privasi digital, serta praktik kode yang aman dan bersih.",
    items: ["Cyber Security", "Web App Hardening", "Digital Privacy", "Git Workflow"],
  },
];

export const PROJECTS_DATA = [
  {
    id: "tomatocare-ai",
    act: "No. 01",
    title: "Tomatocare AI",
    category: "Computer Vision & IoT",
    year: "2025",
    color: "#93D486",
    dark: true,
    image: "/project/project 1.png",
    isPortrait: true,
    description:
      "Sistem pemantauan kelembapan dan suhu berbasis IoT dengan visualisasi data real-time serta deteksi penyakit tanaman tomat menggunakan arsitektur Computer Vision MobileNetV3.",
    story:
      "Dirancang untuk menjembatani sensor lapangan dengan diagnosis visual instan pada perangkat mobile agar petani dapat mengambil tindakan lebih cepat.",
    highlights: [
      "Klasifikasi penyakit daun tomat real-time via kamera smartphone (MobileNetV3)",
      "Monitoring kelembapan & suhu berbasis sensor IoT dengan ringkasan kondisi",
      "Portal distribusi APK web responsif siap unduh di Vercel",
    ],
    technologies: ["MobileNetV3", "Flutter", "Computer Vision", "IoT"],
    liveUrl: "https://portal-download-apk.vercel.app/",
    githubUrl: "https://github.com/indrassuliwa1",
  },
  {
    id: "cv-analyze",
    act: "No. 02",
    title: "CV Analyze with AI",
    category: "AI Web Application",
    year: "2025",
    color: "#3F7A49",
    dark: false,
    image: "/project/project2.png",
    isPortrait: false,
    description:
      "Platform analisis curriculum vitae berbasis AI untuk membantu penyaringan, ekstraksi kompetensi, dan penilaian kecocokan kandidat secara otomatis.",
    story:
      "Mempercepat proses peninjauan dokumen rekrutmen dengan skor ATS, ringkasan kekuatan kandidat, serta deteksi keyword skill yang belum tercantum.",
    highlights: [
      "Skor kecocokan ATS otomatis beserta visualisasi diagnostik",
      "Identifikasi kekuatan profil CV & missing keywords secara terstruktur",
      "Antarmuka analisis modern, cepat, dan mudah dipahami rekruter",
    ],
    technologies: ["ReactJS", "AI Analysis", "Tailwind CSS"],
    liveUrl: "https://cv-analyze-delta.vercel.app/",
    githubUrl: "https://github.com/indrassuliwa1",
  },
  {
    id: "taekwondo",
    act: "No. 03",
    title: "Website Taekwondo",
    category: "Community Web Platform",
    year: "2024",
    color: "#C9EC8F",
    dark: true,
    image: "/project/project3.png",
    isPortrait: false,
    description:
      "Platform digital klub taekwondo untuk pengelolaan anggota, jadwal latihan rutin, dan pusat informasi kejuaraan dalam satu ekosistem terpadu.",
    story:
      "Menghadirkan identitas digital yang energik, modern, dan mudah diakses bagi pengurus, pelatih, maupun atlet klub.",
    highlights: [
      "Landing page interaktif dengan hierarki visual tegas & animasi yang halus",
      "Struktur program, silabus sabuk, jadwal latihan, dan pendaftaran kelas",
      "Responsif penuh di layar desktop maupun perangkat mobile",
    ],
    technologies: ["ReactJS", "Responsive UI", "Web Development"],
    liveUrl: "https://web-taekwondo-sigma.vercel.app/",
    githubUrl: "https://github.com/indrassuliwa1",
  },
  {
    id: "todo-list",
    act: "No. 04",
    title: "Interactive To-Do List",
    category: "Productivity Craft",
    year: "2024",
    color: "#64B37C",
    dark: false,
    image: null, // Taruh screenshot di /public/project/project4.png lalu isi "/project/project4.png" di sini
    isPortrait: false,
    description:
      "Aplikasi manajemen tugas harian dengan transisi mikro yang ekspresif dan persistensi data lokal secara instan di peramban.",
    story:
      "Eksplorasi interaksi antarmuka yang terasa ringan, taktil, dan bebas distraksi untuk mengatur prioritas harian.",
    highlights: [
      "CRUD tugas cepat dengan animasi transisi halus menggunakan Framer Motion",
      "Persistensi data otomatis via Local Storage tanpa butuh login",
      "Filter status & progres penyelesaian tugas secara real-time",
    ],
    technologies: ["ReactJS", "Local Storage", "Framer Motion"],
    liveUrl: "https://github.com/indrassuliwa1",
    githubUrl: "https://github.com/indrassuliwa1",
  },
];

export const EXPERIENCE_DATA = [
  {
    id: "air-consulting",
    chapter: "Babak III",
    company: "PT Air Consulting Group",
    role: "Full Stack Developer Intern",
    type: "Internship",
    period: "Agustus 2025 — Desember 2025",
    description:
      "Mengembangkan aplikasi web end-to-end menggunakan Laravel, React, dan PHP—termasuk perancangan game edukasi serta modul pembelajaran interaktif.",
    technologies: ["Laravel", "React", "PHP", "MySQL"],
  },
  {
    id: "himatif",
    chapter: "Babak II",
    company: "Himpunan Teknik Informatika",
    role: "Mentor Coding",
    type: "Organization & Mentoring",
    period: "Agustus 2025",
    description:
      "Membimbing mahasiswa dan peserta pelatihan dalam merancang struktur halaman, logika interaktif, serta membangun website modern dari dasar.",
    technologies: ["JavaScript", "HTML5", "CSS3"],
  },
  {
    id: "bisa-ai",
    chapter: "Babak I",
    company: "BISA AI Academy",
    role: "MSIB Studi Independen",
    type: "Independent Study",
    period: "Agustus 2024 — Desember 2024",
    description:
      "Mendalami keamanan siber serta membangun proyek aplikasi kolaboratif menggunakan ReactJS, Python, dan arsitektur REST API.",
    technologies: ["ReactJS", "Python", "Cyber Security", "REST API"],
  },
];

// Gambar sertifikat ada di folder /public/Sertifikat.
// Untuk menambah sertifikat baru: taruh gambarnya di folder itu lalu tambahkan satu objek di sini.
// Sertifikat bertanda "TODO" belum punya data penerbit/tahun yang pasti — silakan disesuaikan.
// Alur kerja — empat titik ukur untuk section "Alur".
export const PROCESS_STEPS = [
  {
    number: "01",
    title: "Peta awal",
    description:
      "Masalah, pengguna, dan batasan dipetakan lebih dulu. Ruang lingkup disepakati sebelum satu garis antarmuka digambar.",
  },
  {
    number: "02",
    title: "Cetak biru",
    description:
      "Arsitektur dipilih di sini: alur data, kontrak API, dan struktur komponen. Keputusan mahal diambil sebelum coding dimulai.",
  },
  {
    number: "03",
    title: "Ekspedisi",
    description:
      "Pengerjaan dibagi increment kecil yang bisa didemokan tiap minggu—feedback masuk sebelum lapisan berikutnya ditutup.",
  },
  {
    number: "04",
    title: "Titik ukur",
    description:
      "Rilis bukan garis finis: metrik, bug report, dan umpan balik menentukan lapisan mana yang dipertajam berikutnya.",
  },
];

export const CERTIFICATE_CATEGORIES = [
  "Semua",
  "Profesional",
  "Keamanan Siber",
  "AI & Kreatif",
  "Desain & Produk",
  "Soft Skills & Bahasa",
];

export const CERTIFICATES_DATA = [
  {
    id: 1,
    title: "Full Stack Web Development & Laravel",
    issuer: "PT Air Consulting Group · AfterSchola",
    date: "2026",
    category: "Profesional",
    image: "/Sertifikat/UNINUS_Sertifikat Magang PT AIR Consulting Group-AfterSchola (1)_page-0002.jpg",
  },
  {
    id: 2,
    title: "Magang & Studi Independen BISA AI",
    issuer: "BISA AI",
    date: "2024",
    category: "Profesional",
    image: "/Sertifikat/SERTIFIKAT MAGANG DAN STUDI INDEPENDEN BISA AI (1)_page-0001.jpg",
  },
  {
    id: 3,
    title: "Mentor Web Development",
    issuer: "ICC 2025",
    date: "2024",
    category: "Profesional",
    image: "/Sertifikat/Mentor.jpeg",
  },
  {
    id: 4,
    title: "Cyber Security International",
    issuer: "International Cybersecurity Institute",
    date: "2024",
    category: "Keamanan Siber",
    image: "/Sertifikat/CERTIFIKAT CYBER SEC INTERNATIONAL.jpeg",
  },
  {
    id: 5,
    title: "Digital Privacy in the Modern Age: Memperkuat Keamanan Sandi",
    issuer: "Cybersecurity Academy",
    date: "2024",
    category: "Keamanan Siber",
    image: "/Sertifikat/Digital_Privacy_in_the_Modern_Age___Memperkuat_Keamanan_Sandi.png",
  },
  {
    id: 6,
    title: "Keamanan Online untuk Pemula: Cara Efektif Melindungi Diri di Internet",
    issuer: "Cyber Protection Institute",
    date: "2024",
    category: "Keamanan Siber",
    image: "/Sertifikat/Keamanan_Online_untuk_Pemula__Cara_Efektif_Melindungi_Diri_di_Internet.png",
  },
  {
    id: 7,
    title: "Deteksi Topik Dalam Dokumen Menggunakan BERTopic",
    issuer: "AI & NLP Academy",
    date: "2024",
    category: "AI & Kreatif",
    image: "/Sertifikat/Deteksi_Topik_Dalam_Dokumen_Menggunakan_BERTopic.png",
  },
  {
    id: 8,
    title: "Machine Learning: Traditional vs Generative AI",
    issuer: "Webinar & Pelatihan Daring", // TODO: sesuaikan penerbit
    date: "2024", // TODO: sesuaikan tahun
    category: "AI & Kreatif",
    image: "/Sertifikat/Machine_Learning_Traditional_Vs_Generative_AI.png",
  },
  {
    id: 9,
    title: "Effective Short Video Creation with AI Tools",
    issuer: "Content Creation Institute",
    date: "2024",
    category: "AI & Kreatif",
    image: "/Sertifikat/Effective_Short_Video_Creation_with_Artificial_Intelligence_Tools__Image,_GIF,_Audio_AI.png",
  },
  {
    id: 10,
    title: "How UI/UX Impact Your Business",
    issuer: "Design Excellence Center",
    date: "2024",
    category: "Desain & Produk",
    image: "/Sertifikat/How_UIUX_Impact_Your_Business.png",
  },
  {
    id: 11,
    title: "Kolaborasi Beberapa Tools Desain untuk Membuat Sebuah Content",
    issuer: "Design Tools Academy",
    date: "2024",
    category: "Desain & Produk",
    image: "/Sertifikat/Kolaborasi_Beberapa_Tools_Desain_Untuk_Membuat_Sebuah_Content.png",
  },
  {
    id: 12,
    title: "Level Up Your Gamification",
    issuer: "Webinar & Pelatihan Daring", // TODO: sesuaikan penerbit
    date: "2024", // TODO: sesuaikan tahun
    category: "Desain & Produk",
    image: "/Sertifikat/Level_Up_Your_Gamification.png",
  },
  {
    id: 13,
    title: "Memaksimalkan Game dalam Mendukung Pembelajaran: Prosedur Pengembangan Game Edukasi",
    issuer: "Webinar & Pelatihan Daring", // TODO: sesuaikan penerbit
    date: "2024", // TODO: sesuaikan tahun
    category: "Desain & Produk",
    image: "/Sertifikat/Memaksimalkan_Game_dalam_Mendukung_Pembelajaran__Prosedur_Pengembangan_Game_Edukasi.png",
  },
  {
    id: 14,
    title: "Produktivitas 101 – Tools dan Tips Manajemen Tugas",
    issuer: "Webinar & Pelatihan Daring", // TODO: sesuaikan penerbit
    date: "2024", // TODO: sesuaikan tahun
    category: "Soft Skills & Bahasa",
    image: "/Sertifikat/Produktivitas_101_–_Tools_dan_Tips_Manajemen_Tugas.png",
  },
  {
    id: 15,
    title: "Adaptability and Resilience as Essential Soft Skills",
    issuer: "Professional Development",
    date: "2024",
    category: "Soft Skills & Bahasa",
    // Nama file asli memakai karakter non-breaking space sebelum kata "Skills"
    image: "/Sertifikat/Adaptability_and_Resilience_as_Essential_Soft\u00A0Skills.png",
  },
  {
    id: 16,
    title: "English as a Career Catalyst: Empowering Professionals in the Global Workplace",
    issuer: "Language Learning Academy",
    date: "2024",
    category: "Soft Skills & Bahasa",
    image: "/Sertifikat/English_as_a_Career_Catalyst__Empowering_Professionals_in_the_Global_Workplace.png",
  },
  {
    id: 17,
    title: "Menyiapkan Pitch Deck dan Elevator Pitch Bahasa Inggris",
    issuer: "Webinar & Pelatihan Daring", // TODO: sesuaikan penerbit
    date: "2024", // TODO: sesuaikan tahun
    category: "Soft Skills & Bahasa",
    image: "/Sertifikat/Menyiapkan_Pitch_Deck_dan_Elevator_Pitch_Bahasa_Inggris.png",
  },
  {
    id: 18,
    title: "Upgrade Skillmu: Bahasa Asing sebagai Modal Menjadi Freelancer",
    issuer: "Webinar & Pelatihan Daring", // TODO: sesuaikan penerbit
    date: "2024", // TODO: sesuaikan tahun
    category: "Soft Skills & Bahasa",
    image: "/Sertifikat/Upgrade_Skillmu__Bahasa_Asing_sebagai_Modal_Menjadi_Freelancer.png",
  },
];

// Ubah path gambar menjadi URL aman (spasi, koma, en-dash, dsb.)
export const certImageUrl = (path) => encodeURI(path);

// Navigasi utama & section id
export const NAV_ITEMS = [
  { id: "tentang", label: "Tentang", number: "01" },
  { id: "keahlian", label: "Keahlian", number: "02" },
  { id: "karya", label: "Karya", number: "03" },
  { id: "alur", label: "Alur", number: "04" },
  { id: "pengalaman", label: "Pengalaman", number: "05" },
  { id: "sertifikasi", label: "Sertifikasi", number: "06" },
];

export const MENU_ITEMS = [
  { id: "beranda", label: "Beranda", number: "00" },
  ...NAV_ITEMS,
  { id: "kontak", label: "Kontak", number: "07" },
];
