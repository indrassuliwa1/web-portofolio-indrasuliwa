import React, { useMemo, useState } from "react";
import {
  ArrowDown,
  ArrowUpRight,
  Award,
  Check,
  Copy,
  Mail,
  MousePointerClick,
} from "lucide-react";
import {
  ABOUT_DATA,
  CERTIFICATE_CATEGORIES,
  CERTIFICATES_DATA,
  certImageUrl,
  EXPERIENCE_DATA,
  PERSONAL_INFO,
  PROJECTS_DATA,
  SKILL_TOTEMS,
} from "../../utils/sectionData";
import { GithubIcon, LinkedinIcon } from "../ui/Icons";

const CURRENT_YEAR = new Date().getFullYear();

export default function StorySections({
  selectedSkillId,
  onSelectSkill,
  onSelectProject,
  onSelectCertificate,
  onLayoutChange,
  contactHighlight,
}) {
  const [certCategory, setCertCategory] = useState("Semua");
  const [showAllMobileCerts, setShowAllMobileCerts] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const activeSkill =
    SKILL_TOTEMS.find((s) => s.id === selectedSkillId) || SKILL_TOTEMS[0];

  const filteredCertificates = useMemo(() => {
    if (certCategory === "Semua") return CERTIFICATES_DATA;
    return CERTIFICATES_DATA.filter((c) => c.category === certCategory);
  }, [certCategory]);

  const handleToggleAllMobileCerts = () => {
    setShowAllMobileCerts((prev) => !prev);
    onLayoutChange?.();
  };

  const handleSelectCertCategory = (cat) => {
    setCertCategory(cat);
    onLayoutChange?.();
  };

  const whatsappUrl = `https://wa.me/${PERSONAL_INFO.phoneRaw}?text=Halo%20Indra%20Suliwa,%20saya%20tertarik%20berdiskusi%20setelah%20melihat%20portofolio%203D%20Anda.`;

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.email).then(() => {
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    });
  };

  return (
    <main className="pointer-events-none relative z-10">
      {/* =====================================================================
          SCENE 01 — INTRODUCTION (07:00 Pagi · Center Stage Marionette)
         ===================================================================== */}
      <section
        id="scene-intro"
        data-scene-index="0"
        className="story-scene relative flex min-h-[100dvh] flex-col justify-between px-4 pb-20 pt-20 sm:px-12 sm:pb-12 sm:pt-24 lg:px-20"
      >
        <div className="story-reveal mx-auto max-w-3xl rounded-3xl bg-[#F6F0E6]/70 px-5 py-4 text-center backdrop-blur-[3px] sm:px-10 sm:py-5">
          <p className="font-mono text-[10px] font-bold uppercase tracking-[0.3em] text-[#7A4B2E] sm:text-[11px]">
            Scene 01 · Prologue · 07:00
          </p>
          <h1 className="mt-2 font-serif text-4xl font-bold tracking-tight text-[#1A110B] sm:mt-2.5 sm:text-7xl lg:text-[5.5rem] lg:leading-[0.96]">
            {PERSONAL_INFO.headline}
          </h1>
          <p className="mt-2 font-serif text-lg font-semibold italic text-[#324B5E] sm:mt-2.5 sm:text-2xl">
            {PERSONAL_INFO.role}
          </p>
        </div>

        {/* Center space kept clear for the 3D Wooden Marionette */}
        <div className="my-auto h-[30vh] sm:h-[42vh]" />

        <div className="story-reveal mx-auto flex w-full max-w-5xl flex-col items-center justify-between gap-4 sm:flex-row sm:items-end sm:gap-5">
          <p className="max-w-md rounded-2xl border border-[#4A3425]/20 bg-[#FAF5EC]/90 px-4 py-3 text-center font-serif text-sm font-semibold italic leading-relaxed text-[#2D1F16] shadow-md backdrop-blur-sm sm:px-5 sm:py-3.5 sm:text-left sm:text-lg">
            “{PERSONAL_INFO.prologueQuote}”
          </p>

          <div className="flex items-center gap-2.5 rounded-full border border-[#4A3425]/25 bg-[#FAF5EC]/90 px-4 py-2 text-[#1A110B] shadow-md backdrop-blur-sm">
            <span className="font-mono text-[10px] font-bold uppercase tracking-[0.22em]">
              Scroll untuk memulai kisah
            </span>
            <ArrowDown className="h-3.5 w-3.5 animate-bounce text-[#9E4B3B]" />
          </div>
        </div>
      </section>

      {/* =====================================================================
          SCENE 02 — ABOUT ME (09:30 Pagi · Scholar Desk on Left, Card on Right)
         ===================================================================== */}
      <section
        id="scene-about"
        data-scene-index="1"
        className="story-scene relative flex min-h-[115vh] items-end px-4 pb-20 pt-[42vh] sm:px-12 md:items-center md:py-24 lg:px-20"
      >
        <div className="mx-auto w-full max-w-6xl">
          <div
            data-ui-card="true"
            className="story-reveal pointer-events-auto ml-auto w-full max-w-lg rounded-2xl border-2 border-[#4A3425]/25 bg-[#FAF5EC]/95 p-7 shadow-2xl shadow-[#241912]/10 backdrop-blur-md sm:p-9"
          >
            <p className="font-mono text-[11px] font-bold uppercase tracking-[0.26em] text-[#9E4B3B]">
              Scene 02 · About the Artisan
            </p>
            <h2 className="mt-2 font-serif text-3xl font-bold leading-snug text-[#1A110B] sm:text-4xl">
              {ABOUT_DATA.chapterTitle}
            </h2>

            <div className="mt-5 space-y-4 text-sm font-medium leading-7 text-[#2C1E15]">
              {ABOUT_DATA.bio.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-6 rounded-xl border border-[#4A3425]/25 bg-[#EFE7DA] p-4">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <span className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#5C4435]">
                  Latar Akademik
                </span>
                <span className="font-mono text-xs font-bold text-[#324B5E]">
                  IPK {ABOUT_DATA.education.gpa}
                </span>
              </div>
              <p className="mt-1 font-serif text-xl font-bold text-[#1A110B]">
                {ABOUT_DATA.education.degree}
              </p>
              <p className="text-xs font-semibold text-[#4A3425]">
                {ABOUT_DATA.education.campus} · {PERSONAL_INFO.location}
              </p>
            </div>

            <ul className="mt-6 space-y-2.5 border-t border-[#4A3425]/20 pt-5">
              {ABOUT_DATA.focus.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-3 text-xs font-semibold leading-relaxed text-[#2D1F16]"
                >
                  <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#9E4B3B]" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SCENE 03 — SKILLS (12:00 Siang · 3D Sculptures on Right, Card on Left)
         ===================================================================== */}
      <section
        id="scene-skills"
        data-scene-index="2"
        className="story-scene relative flex min-h-[115vh] items-end px-4 pb-20 pt-[42vh] sm:px-12 md:items-center md:py-24 lg:px-20"
      >
        <div className="mx-auto w-full max-w-6xl">
          <div
            data-ui-card="true"
            className="story-reveal pointer-events-auto mr-auto w-full max-w-lg rounded-2xl border-2 border-[#4A3425]/25 bg-[#FAF5EC]/95 p-7 shadow-2xl shadow-[#241912]/10 backdrop-blur-md sm:p-9"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="font-mono text-[11px] font-bold uppercase tracking-[0.26em] text-[#324B5E]">
                Scene 03 · The Mechanical Atelier
              </p>
              <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold text-[#5C4435]">
                <MousePointerClick className="h-3 w-3" />
                Klik objek 3D di panggung
              </span>
            </div>

            <h2 className="mt-2 font-serif text-3xl font-bold text-[#1A110B] sm:text-4xl">
              Instrumen & Keahlian
            </h2>

            <div className="mt-5 flex flex-wrap gap-1.5">
              {SKILL_TOTEMS.map((totem) => {
                const isSelected = totem.id === activeSkill.id;
                return (
                  <button
                    key={totem.id}
                    onClick={() => onSelectSkill(totem.id)}
                    className={`cursor-pointer rounded-full border px-3 py-1.5 text-xs font-semibold transition ${
                      isSelected
                        ? "border-[#1A110B] bg-[#1A110B] text-[#FAF5EC]"
                        : "border-[#4A3425]/30 bg-[#EFE7DA] text-[#2D1F16] hover:border-[#1A110B]"
                    }`}
                  >
                    {totem.actNumber}. {totem.title}
                  </button>
                );
              })}
            </div>

            <div className="mt-6 rounded-xl border border-[#4A3425]/25 bg-[#EFE7DA] p-5">
              <div className="flex items-center justify-between">
                <span
                  className="font-mono text-[10px] font-bold uppercase tracking-[0.22em]"
                  style={{ color: activeSkill.color }}
                >
                  Artifact · {activeSkill.artifactName}
                </span>
                <span className="font-serif text-sm font-semibold italic text-[#4A3425]">
                  Act {activeSkill.actNumber}
                </span>
              </div>

              <h3 className="mt-1 font-serif text-2xl font-bold text-[#1A110B]">
                {activeSkill.title}
              </h3>
              <p className="mt-2 text-xs font-medium leading-6 text-[#2D1F16]">
                {activeSkill.summary}
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                {activeSkill.items.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-[#4A3425]/25 bg-[#FAF5EC] px-3 py-1 text-xs font-semibold text-[#1A110B]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SCENE 04 — PROJECTS (15:30 Sore · Shadow-Box Gallery on Left, Card on Right)
         ===================================================================== */}
      <section
        id="scene-projects"
        data-scene-index="3"
        className="story-scene relative flex min-h-[120vh] items-end px-4 pb-20 pt-[42vh] sm:px-12 md:items-center md:py-24 lg:px-20"
      >
        <div className="mx-auto w-full max-w-6xl">
          <div
            data-ui-card="true"
            className="story-reveal pointer-events-auto ml-auto w-full max-w-lg rounded-2xl border-2 border-[#4A3425]/25 bg-[#FAF5EC]/95 p-7 shadow-2xl shadow-[#241912]/10 backdrop-blur-md sm:p-9"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="font-mono text-[11px] font-bold uppercase tracking-[0.26em] text-[#9E4B3B]">
                Scene 04 · Miniature Gallery
              </p>
              <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold text-[#5C4435]">
                <MousePointerClick className="h-3 w-3" />
                Klik bingkai 3D atau daftar karya
              </span>
            </div>

            <h2 className="mt-2 font-serif text-3xl font-bold text-[#1A110B] sm:text-4xl">
              Karya & Eksperimen Terpilih
            </h2>
            <p className="mt-2 text-xs font-medium leading-6 text-[#3D2D22]">
              Setiap panggung mini merepresentasikan solusi nyata—mulai dari deteksi penyakit
              tanaman berbasis Computer Vision hingga analisis dokumen dengan AI.
            </p>

            <div className="mt-5 divide-y divide-[#4A3425]/20 border-y border-[#4A3425]/20">
              {PROJECTS_DATA.map((proj) => (
                <button
                  key={proj.id}
                  onClick={() => onSelectProject(proj.id)}
                  className="group flex w-full cursor-pointer items-center justify-between gap-3.5 py-3.5 text-left transition hover:pl-1.5"
                >
                  <div className="flex min-w-0 items-center gap-3.5">
                    <div className="h-12 w-16 shrink-0 overflow-hidden rounded-lg border border-[#4A3425]/25 bg-[#12141f]">
                      {proj.image ? (
                        <img
                          src={certImageUrl(proj.image)}
                          alt={proj.title}
                          loading="lazy"
                          className="h-full w-full object-cover transition duration-300 group-hover:scale-110"
                        />
                      ) : (
                        <div className="grid h-full w-full place-items-center font-mono text-[10px] font-bold text-amber-300">
                          LIVE UI
                        </div>
                      )}
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span
                          className="font-mono text-[10px] font-bold uppercase tracking-widest"
                          style={{ color: proj.color }}
                        >
                          {proj.act}
                        </span>
                        <span className="truncate text-xs font-semibold text-[#5C4435]">
                          · {proj.category}
                        </span>
                      </div>
                      <h3 className="mt-0.5 truncate font-serif text-xl font-bold text-[#1A110B] group-hover:text-[#9E4B3B] sm:text-2xl">
                        {proj.title}
                      </h3>
                    </div>
                  </div>

                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#4A3425]/30 text-[#1A110B] transition group-hover:border-[#1A110B] group-hover:bg-[#1A110B] group-hover:text-[#FAF5EC]">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </button>
              ))}
            </div>

            <button
              onClick={() => onSelectProject(null)}
              className="mt-6 flex w-full cursor-pointer items-center justify-between gap-3 rounded-xl border border-red-900/40 bg-[#12131c] px-5 py-3.5 text-left text-[#FAF5EC] shadow-lg transition hover:bg-[#1c1016]"
            >
              <div>
                <span className="block font-mono text-[10px] font-bold uppercase tracking-[0.24em] text-red-400">
                  Pindah Dimensi · Fullscreen Showcase
                </span>
                <span className="mt-0.5 block font-serif text-lg font-bold">
                  Masuki The Shadow Gallery ({PROJECTS_DATA.length} Proyek)
                </span>
              </div>
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-red-400/40 bg-red-950/60 text-red-300">
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </button>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SCENE 05 — EXPERIENCE (17:45 Senja · Lantern Posts on Right, Card on Left)
         ===================================================================== */}
      <section
        id="scene-experience"
        data-scene-index="4"
        className="story-scene relative flex min-h-[115vh] items-end px-4 pb-20 pt-[42vh] sm:px-12 md:items-center md:py-24 lg:px-20"
      >
        <div className="mx-auto w-full max-w-6xl">
          <div
            data-ui-card="true"
            className="story-reveal pointer-events-auto mr-auto w-full max-w-lg rounded-2xl border-2 border-[#4A3425]/25 bg-[#FAF5EC]/95 p-7 shadow-2xl shadow-[#241912]/10 backdrop-blur-md sm:p-9"
          >
            <p className="font-mono text-[11px] font-bold uppercase tracking-[0.26em] text-[#8C4D27]">
              Scene 05 · Lantern Chronicle · 17:45 Senja
            </p>
            <h2 className="mt-2 font-serif text-3xl font-bold text-[#1A110B] sm:text-4xl">
              Jejak Perjalanan & Pengalaman
            </h2>

            <div className="mt-6 space-y-6 border-l-2 border-[#4A3425]/30 pl-5">
              {EXPERIENCE_DATA.map((exp) => (
                <div key={exp.id} className="relative">
                  <span className="absolute -left-[27px] top-1.5 h-3 w-3 rounded-full border-2 border-[#FAF5EC] bg-[#9E4B3B]" />
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <span className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#9E4B3B]">
                      {exp.chapter} · {exp.type}
                    </span>
                    <span className="font-mono text-[11px] font-semibold text-[#5C4435]">
                      {exp.period}
                    </span>
                  </div>
                  <h3 className="mt-1 font-serif text-2xl font-bold text-[#1A110B]">
                    {exp.role}
                  </h3>
                  <p className="text-xs font-bold text-[#324B5E]">{exp.company}</p>
                  <p className="mt-2 text-xs font-medium leading-6 text-[#2D1F16]">
                    {exp.description}
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {exp.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-[#4A3425]/25 bg-[#EFE7DA] px-2.5 py-0.5 text-[11px] font-semibold text-[#2D1F16]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SCENE 06 — HALL OF LAURELS / CERTIFICATIONS (19:15 Petang · Wall on Left, Gallery on Right)
         ===================================================================== */}
      <section
        id="scene-certificates"
        data-scene-index="5"
        className="story-scene relative flex min-h-[120vh] items-end px-4 pb-20 pt-[40vh] sm:px-12 md:items-center md:py-24 lg:px-20"
      >
        <div className="mx-auto w-full max-w-6xl">
          <div
            data-ui-card="true"
            className="story-reveal pointer-events-auto ml-auto w-full max-w-xl rounded-2xl border-2 border-[#C49A52]/45 bg-[#FAF5EC]/95 p-5 shadow-2xl shadow-black/25 backdrop-blur-md sm:p-8"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="font-mono text-[11px] font-bold uppercase tracking-[0.26em] text-[#8A6220]">
                Scene 06 · Hall of Laurels · 19:15 Petang
              </p>
              <span className="inline-flex items-center gap-1 rounded-full bg-[#B5893E]/15 px-2.5 py-0.5 font-mono text-[10px] font-bold text-[#7A5216]">
                <Award className="h-3 w-3" />
                {CERTIFICATES_DATA.length} Sertifikat
              </span>
            </div>

            <h2 className="mt-2 font-serif text-3xl font-bold text-[#1A110B] sm:text-4xl">
              Sertifikasi & Pencapaian
            </h2>
            <p className="mt-1.5 text-xs font-medium leading-relaxed text-[#3D2D22]">
              Klik bingkai di dinding panggung 3D atau kartu di bawah untuk memperbesar setiap
              sertifikat secara penuh.
            </p>

            {/* Category Filter Pills */}
            <div className="mt-4 flex flex-wrap gap-1.5">
              {CERTIFICATE_CATEGORIES.map((cat) => {
                const active = certCategory === cat;
                return (
                  <button
                    key={cat}
                    onClick={() => handleSelectCertCategory(cat)}
                    className={`cursor-pointer rounded-full border px-3 py-1 text-[11px] font-semibold transition ${
                      active
                        ? "border-[#1A110B] bg-[#1A110B] text-[#FAF5EC]"
                        : "border-[#4A3425]/25 bg-[#EFE7DA] text-[#2D1F16] hover:border-[#1A110B]"
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            {/* All Certificates Thumbnail Grid (no nested scroll trap on mobile) */}
            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 md:max-h-[52vh] md:overflow-y-auto md:pr-1">
              {filteredCertificates.map((cert, idx) => (
                <button
                  key={cert.id}
                  onClick={() => onSelectCertificate(cert.id)}
                  className={`group flex cursor-pointer flex-col overflow-hidden rounded-xl border border-[#4A3425]/20 bg-[#EFE7DA]/80 text-left transition hover:border-[#B5893E] hover:bg-[#FAF5EC] hover:shadow-md ${
                    !showAllMobileCerts && idx >= 4 ? "hidden md:flex" : "flex"
                  }`}
                >
                  <div className="relative h-28 w-full overflow-hidden bg-[#E2D6C2]">
                    <img
                      src={certImageUrl(cert.image)}
                      alt={cert.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                    />
                    <span className="absolute right-2 top-2 rounded-full bg-[#1A110B]/80 px-2 py-0.5 font-mono text-[10px] font-semibold text-[#FAF5EC]">
                      {cert.date}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-3">
                    <h3 className="line-clamp-2 font-serif text-base font-bold leading-snug text-[#1A110B] group-hover:text-[#9E4B3B]">
                      {cert.title}
                    </h3>
                    <p className="mt-1.5 truncate font-mono text-[10px] font-semibold text-[#5C4435]">
                      {cert.issuer}
                    </p>
                  </div>
                </button>
              ))}
            </div>

            {filteredCertificates.length > 4 && (
              <div className="mt-4 flex justify-center md:hidden">
                <button
                  onClick={handleToggleAllMobileCerts}
                  className="cursor-pointer rounded-full border border-[#4A3425]/35 bg-[#EFE7DA] px-5 py-2 text-xs font-bold text-[#1A110B] transition active:scale-95"
                >
                  {showAllMobileCerts
                    ? "Tampilkan Lebih Sedikit"
                    : `Lihat Semua (${filteredCertificates.length} Sertifikat)`}
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* =====================================================================
          SCENE 07 — CONTACT (21:30 Malam · Curtain Call under Starry Sky & Moon)
         ===================================================================== */}
      <section
        id="scene-contact"
        data-scene-index="6"
        className="story-scene relative flex min-h-[100dvh] flex-col justify-end px-4 pb-24 pt-[38vh] sm:px-12 md:pt-28 lg:px-20 lg:pb-14"
      >
        <div className="mx-auto w-full max-w-4xl">
          <div
            data-ui-card="true"
            className={`story-reveal pointer-events-auto rounded-3xl border-2 bg-[#FAF5EC]/95 p-7 text-center shadow-2xl shadow-black/40 backdrop-blur-md transition duration-500 sm:p-11 ${
              contactHighlight
                ? "border-[#E6C78B] ring-4 ring-[#E6C78B]/40"
                : "border-[#E6C78B]/45"
            }`}
          >
            <p className="font-mono text-[11px] font-bold uppercase tracking-[0.32em] text-[#324B5E]">
              Scene 07 · Curtain Call · 21:30 Malam
            </p>
            <h2 className="mt-2 font-serif text-4xl font-bold text-[#1A110B] sm:text-5xl">
              Mari Menulis Babak Berikutnya
            </h2>
            <p className="mx-auto mt-3 max-w-lg text-sm font-medium leading-7 text-[#2D1F16]">
              Terbuka untuk peluang kerja Full Stack / Software Engineer, kolaborasi proyek
              kreatif, maupun diskusi seputar pengembangan aplikasi web.
            </p>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="inline-flex items-center gap-2 rounded-full bg-[#1A110B] px-6 py-3 text-xs font-semibold tracking-wide text-[#FAF5EC] transition hover:bg-[#4A3425]"
              >
                <Mail className="h-3.5 w-3.5" />
                {PERSONAL_INFO.email}
              </a>

              <button
                onClick={handleCopyEmail}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#4A3425]/35 bg-[#EFE7DA] px-4 py-3 text-xs font-semibold text-[#1A110B] transition hover:border-[#1A110B]"
              >
                {copiedEmail ? (
                  <Check className="h-3.5 w-3.5 text-[#3F6A43]" />
                ) : (
                  <Copy className="h-3.5 w-3.5" />
                )}
                {copiedEmail ? "Email Tersalin" : "Salin Email"}
              </button>
            </div>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-6 border-t border-[#4A3425]/20 pt-6 text-xs font-bold text-[#2D1F16]">
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 transition hover:text-[#9E4B3B]"
              >
                <GithubIcon className="h-4 w-4" />
                GitHub
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>

              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 transition hover:text-[#9E4B3B]"
              >
                <LinkedinIcon className="h-4 w-4" />
                LinkedIn
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 transition hover:text-[#9E4B3B]"
              >
                WhatsApp ({PERSONAL_INFO.phone})
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          <footer className="mt-6 flex flex-wrap items-center justify-between gap-2 px-2 font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-[#E6DEC8]/90">
            <span>© {CURRENT_YEAR} {PERSONAL_INFO.name}</span>
            <span>Crafted with Three.js · GSAP · Lenis</span>
          </footer>
        </div>
      </section>
    </main>
  );
}
