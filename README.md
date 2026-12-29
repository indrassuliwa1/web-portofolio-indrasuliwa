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
- `src/components/parallax/` — Navbar, Hero, About, Skills, Projects, Experience, Certificates, Contact, modal, dan dekorasi.
- `src/utils/sectionData.js` — seluruh konten personal, skill, proyek, pengalaman, dan sertifikat (mudah diedit).
- `src/index.css` — grain kertas, animasi CSS ringan, dan utilitas visual.

## Catatan desain

- Parallax berbasis `transform` GPU-friendly (`data-parallax`, `data-parallax-scope`, `data-parallax-x`).
- Menghormati `prefers-reduced-motion` dan menonaktifkan smooth wheel di perangkat sentuh.
- Section Sertifikasi menampilkan 6 sertifikat pilihan; koleksi lengkap (18) dibuka lewat modal galeri dengan filter kategori.
- Aset proyek & sertifikat berada di `public/project/` dan `public/Sertifikat/`.
