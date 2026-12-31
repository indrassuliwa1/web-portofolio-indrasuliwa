# Porto Indra — Parallax Portfolio

Portofolio interaktif **Indra Suliwa — Full Stack Developer** dengan desain parallax berlapis.
Dibangun ringan tanpa Three.js/WebGL: hanya React, GSAP ScrollTrigger, Lenis, Tailwind CSS, dan animasi CSS.

## Menjalankan

```bash
npm install
npm run dev
```

Build produksi:

```bash
npm run build
npm run preview
```

## Struktur

- `src/App.jsx` — orkestrasi smooth scroll (Lenis), ScrollTrigger, parallax, reveal, dan state modal/navigasi.
- `src/components/parallax/` — Navbar, Hero, About, Skills, Projects, Process (Alur), Experience, Certificates, Contact, modal, dan dekorasi (Contours, SectionMarker, Decor).
- `src/components/ui/` — ikon dan CountUp.
- `src/hooks/interactions.js` — parallax cursor global, spotlight, tombol magnetik, kecepatan scroll, dan skew.
- `src/utils/sectionData.js` — seluruh konten personal, skill, proyek, alur kerja, pengalaman, dan sertifikat (mudah diedit).
- `src/index.css` — grain kertas, spotlight, crop marks, animasi CSS ringan.

## Catatan desain

- Identitas visual "peta lapangan": medan kontur topografis, penanda section vertikal di tepi halaman, crop marks registration pada kartu, dan rute waypoint di section Alur.
- Palet hijau berlapis — `#457A4C`, `#64B37C`, `#93D486`, `#DCEFC4` (token tersedia di `tailwind.config.js`).
- Parallax berbasis `transform` GPU-friendly (`data-parallax`, `data-parallax-scope`, `data-parallax-x`).
- Interaksi cursor: parallax horizontal mengikuti mouse di seluruh halaman, tilt 3D pada kartu kode, spotlight pada kartu, tombol magnetik, count-up statistik, dan marquee yang reaktif terhadap kecepatan scroll.
- Menghormati `prefers-reduced-motion` dan menonaktifkan smooth wheel di perangkat sentuh.
- Section Sertifikasi menampilkan 6 sertifikat pilihan; koleksi lengkap (18) dibuka lewat modal galeri dengan filter kategori.
- Aset proyek & sertifikat berada di `public/project/` dan `public/Sertifikat/`.
