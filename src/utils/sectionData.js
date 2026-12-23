// ============================================================================
// PORTFOLIO CONTENT CONFIGURATION
// Edit data di bawah ini dengan mudah untuk mengganti informasi personal,
// daftar keahlian, proyek, pengalaman, maupun sertifikasi.
// ============================================================================

export const PERSONAL_INFO = {
  name: "Indra Suliwa",
  headline: "Indra Suliwa",
  role: "Creative Developer & Full Stack Software Engineer",
  shortRole: "Full Stack Developer",
  prologueQuote:
    "Setiap baris kode adalah benang halus yang menggerakkan ide menjadi pengalaman nyata yang hidup, hangat, dan bermakna.",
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
    artifactName: "The Brass Pendulum",
    color: "#8C6548",
    summary: "Fondasi bahasa pemrograman untuk logika aplikasi, otomasi, dan pemrosesan data.",
    items: ["JavaScript (ES6+)", "PHP", "Python", "SQL", "HTML5", "CSS3"],
  },
  {
    id: "frontend",
    actNumber: "II",
    title: "Frontend & Interactive UI",
    artifactName: "The Optical Prism",
    color: "#4B6478",
    summary: "Membangun antarmuka modern yang halus, responsif, dan imersif di berbagai layar.",
    items: ["React", "Tailwind CSS", "Three.js", "GSAP", "Framer Motion", "Flutter"],
  },
  {
    id: "backend",
    actNumber: "III",
    title: "Backend & Database",
    artifactName: "The Clockwork Gears",
    color: "#9E4B3B",
    summary: "Merancang layanan server, autentikasi, integrasi API, dan skema penyimpanan relasional.",
    items: ["Laravel", "RESTful API", "MySQL", "PostgreSQL", "Architecture MVC"],
  },
  {
    id: "ai-ml",
    actNumber: "IV",
    title: "AI, Vision & IoT",
    artifactName: "The Botanical Lens",
    color: "#5C7A58",
    summary: "Integrasi model kecerdasan buatan dan computer vision ke dalam produk aplikatif.",
    items: ["Computer Vision", "MobileNetV3", "BERTopic NLP", "AI Integration", "IoT Telemetry"],
  },
  {
    id: "security",
    actNumber: "V",
    title: "Cybersecurity & Quality",
    artifactName: "The Guardian Astrolabe",
    color: "#B5893E",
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
    color: "#5C7A58",
    description:
      "Sistem pemantauan kelembapan dan suhu berbasis IoT dengan visualisasi data real-time serta deteksi penyakit tanaman tomat menggunakan arsitektur Computer Vision MobileNetV3.",
    story:
      "Dirancang untuk menjembatani sensor lapangan dengan diagnosis visual instan pada perangkat mobile agar petani dapat mengambil tindakan lebih cepat.",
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
    color: "#4B6478",
    description:
      "Platform analisis curriculum vitae berbasis AI untuk membantu penyaringan, ekstraksi kompetensi, dan penilaian kecocokan kandidat secara otomatis.",
    story:
      "Mempercepat proses peninjauan dokumen rekrutmen dengan antarmuka web yang ringkas dan umpan balik terstruktur.",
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
    color: "#9E4B3B",
    description:
      "Platform digital klub taekwondo untuk pengelolaan anggota, jadwal latihan rutin, dan pusat informasi kejuaraan dalam satu ekosistem terpadu.",
    story:
      "Menghadirkan identitas digital yang rapi dan mudah diakses bagi pengurus, pelatih, maupun atlet klub.",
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
    color: "#B5893E",
    description:
      "Aplikasi manajemen tugas harian dengan transisi mikro yang ekspresif dan persistensi data lokal secara instan di peramban.",
    story:
      "Eksplorasi interaksi antarmuka yang terasa ringan, taktil, dan bebas distraksi untuk mengatur prioritas harian.",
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

export const CERTIFICATES_DATA = [
  { id: 1, title: "Full Stack Web Development & Laravel", issuer: "PT Air Consulting Group", date: "2026" },
  { id: 2, title: "Cyber Security International", issuer: "International Cybersecurity Institute", date: "2024" },
  { id: 3, title: "Magang & Studi Independen BISA AI", issuer: "BISA AI", date: "2024" },
  { id: 4, title: "Mentor Web Development", issuer: "ICC 2025", date: "2024" },
  { id: 5, title: "Deteksi Topik Dalam Dokumen Menggunakan BERTopic", issuer: "AI & NLP Academy", date: "2024" },
  { id: 6, title: "How UI/UX Impact Your Business", issuer: "Design Excellence Center", date: "2024" },
  { id: 7, title: "Digital Privacy in the Modern Age", issuer: "Cybersecurity Academy", date: "2024" },
  { id: 8, title: "Adaptability and Resilience as Essential Soft Skills", issuer: "Professional Development", date: "2024" },
  { id: 9, title: "Effective Short Video Creation with AI Tools", issuer: "Content Creation Institute", date: "2024" },
  { id: 10, title: "English as a Career Catalyst", issuer: "Language Learning Academy", date: "2024" },
  { id: 11, title: "Keamanan Online untuk Pemula", issuer: "Cyber Protection Institute", date: "2024" },
  { id: 12, title: "Kolaborasi Beberapa Tools Desain", issuer: "Design Tools Academy", date: "2024" },
];

export const STORY_SCENES = [
  { id: "scene-intro", number: "01", label: "Prologue" },
  { id: "scene-about", number: "02", label: "About" },
  { id: "scene-skills", number: "03", label: "Atelier" },
  { id: "scene-projects", number: "04", label: "Gallery" },
  { id: "scene-experience", number: "05", label: "Chronicle" },
  { id: "scene-contact", number: "06", label: "Curtain Call" },
];
