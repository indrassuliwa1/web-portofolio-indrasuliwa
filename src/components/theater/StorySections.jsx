import React, { useState } from "react";
import {
  ArrowDown,
  ArrowUpRight,
  Check,
  ChevronDown,
  Copy,
  Mail,
  MousePointerClick,
} from "lucide-react";
import {
  ABOUT_DATA,
  CERTIFICATES_DATA,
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
  contactHighlight,
}) {
  const [showCerts, setShowCerts] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const activeSkill =
    SKILL_TOTEMS.find((s) => s.id === selectedSkillId) || SKILL_TOTEMS[0];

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
          SCENE 01 — INTRODUCTION (Center Stage Marionette Hero)
         ===================================================================== */}
      <section
        id="scene-intro"
        data-scene-index="0"
        className="story-scene relative flex min-h-screen flex-col justify-between px-6 pb-10 pt-24 sm:px-12 lg:px-20"
      >
        {/* Top Editorial Title Framing the 3D Stage */}
        <div className="story-reveal mx-auto max-w-3xl text-center">
          <p className="font-mono text-[11px] uppercase tracking-[0.34em] text-[#7A5C46]">
            Scene 01 · Prologue
          </p>
          <h1 className="mt-3 font-serif text-5xl font-medium tracking-tight text-[#241912] sm:text-7xl lg:text-[5.5rem] lg:leading-[0.98]">
            {PERSONAL_INFO.headline}
          </h1>
          <p className="mt-3 font-serif text-xl italic text-[#4B6478] sm:text-2xl">
            {PERSONAL_INFO.role}
          </p>
        </div>

        {/* Center space intentionally left open so the 3D Wooden Marionette commands focus */}
        <div className="my-auto h-[38vh] sm:h-[44vh]" />

        {/* Bottom Poetic Note & Minimalist Scroll Cue */}
        <div className="story-reveal mx-auto flex w-full max-w-5xl flex-col items-center justify-between gap-6 sm:flex-row sm:items-end">
          <p className="max-w-sm text-center font-serif text-base italic leading-relaxed text-[#5C4435] sm:text-left sm:text-lg">
            “{PERSONAL_INFO.prologueQuote}”
          </p>

          <div className="flex flex-col items-center gap-2 text-[#6B5344] sm:items-end">
            <span className="font-mono text-[10px] uppercase tracking-[0.28em]">
              Scroll untuk memulai kisah
            </span>
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#4A3425]/25 bg-[#F6F0E6]/70">
              <ArrowDown className="h-3.5 w-3.5 animate-bounce text-[#4A3425]" />
            </span>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SCENE 02 — ABOUT ME (Puppet & Scholar's Study on Left, Card on Right)
         ===================================================================== */}
      <section
        id="scene-about"
        data-scene-index="1"
        className="story-scene relative flex min-h-[115vh] items-center px-5 py-24 sm:px-12 lg:px-20"
      >
        <div className="mx-auto w-full max-w-6xl">
          <div
            data-ui-card="true"
            className="story-reveal pointer-events-auto ml-auto w-full max-w-lg rounded-2xl border border-[#4A3425]/20 bg-[#F6F0E6]/88 p-7 shadow-xl shadow-[#4A3425]/5 backdrop-blur-md sm:p-9"
          >
            <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-[#9E4B3B]">
              Scene 02 · About the Artisan
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold leading-snug text-[#241912] sm:text-4xl">
              {ABOUT_DATA.chapterTitle}
            </h2>

            <div className="mt-5 space-y-4 text-sm leading-7 text-[#3D2D22]">
              {ABOUT_DATA.bio.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            {/* Education Plaque */}
            <div className="mt-6 rounded-xl border border-[#4A3425]/15 bg-[#EFE7DA]/80 p-4">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#7A5C46]">
                  Latar Akademik
                </span>
                <span className="font-mono text-xs font-medium text-[#4B6478]">
                  IPK {ABOUT_DATA.education.gpa}
                </span>
              </div>
              <p className="mt-1 font-serif text-xl font-semibold text-[#241912]">
                {ABOUT_DATA.education.degree}
              </p>
              <p className="text-xs text-[#6B5344]">
                {ABOUT_DATA.education.campus} · {PERSONAL_INFO.location}
              </p>
            </div>

            {/* Core Principles */}
            <ul className="mt-6 space-y-2.5 border-t border-[#4A3425]/15 pt-5">
              {ABOUT_DATA.focus.map((point) => (
                <li key={point} className="flex items-start gap-3 text-xs leading-relaxed text-[#4A3425]">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#9E4B3B]" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SCENE 03 — SKILLS (3D Sculptures on Right, Interactive Atelier on Left)
         ===================================================================== */}
      <section
        id="scene-skills"
        data-scene-index="2"
        className="story-scene relative flex min-h-[115vh] items-center px-5 py-24 sm:px-12 lg:px-20"
      >
        <div className="mx-auto w-full max-w-6xl">
          <div
            data-ui-card="true"
            className="story-reveal pointer-events-auto mr-auto w-full max-w-lg rounded-2xl border border-[#4A3425]/20 bg-[#F6F0E6]/88 p-7 shadow-xl shadow-[#4A3425]/5 backdrop-blur-md sm:p-9"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-[#4B6478]">
                Scene 03 · The Mechanical Atelier
              </p>
              <span className="inline-flex items-center gap-1.5 font-mono text-[10px] text-[#7A5C46]">
                <MousePointerClick className="h-3 w-3" />
                Klik objek 3D di panggung
              </span>
            </div>

            <h2 className="mt-2 font-serif text-3xl font-semibold text-[#241912] sm:text-4xl">
              Instrumen & Keahlian
            </h2>

            {/* Discipline Selector Tabs synced with 3D Pedestals */}
            <div className="mt-5 flex flex-wrap gap-1.5">
              {SKILL_TOTEMS.map((totem) => {
                const isSelected = totem.id === activeSkill.id;
                return (
                  <button
                    key={totem.id}
                    onClick={() => onSelectSkill(totem.id)}
                    className={`cursor-pointer rounded-full border px-3 py-1.5 text-xs font-medium transition ${
                      isSelected
                        ? "border-[#241912] bg-[#241912] text-[#F6F0E6]"
                        : "border-[#4A3425]/20 bg-[#EFE7DA]/70 text-[#4A3425] hover:border-[#4A3425]"
                    }`}
                  >
                    {totem.actNumber}. {totem.title}
                  </button>
                );
              })}
            </div>

            {/* Active 3D Totem Detail */}
            <div className="mt-6 rounded-xl border border-[#4A3425]/15 bg-[#EFE7DA]/75 p-5">
              <div className="flex items-center justify-between">
                <span
                  className="font-mono text-[10px] uppercase tracking-[0.22em]"
                  style={{ color: activeSkill.color }}
                >
                  Artifact · {activeSkill.artifactName}
                </span>
                <span className="font-serif text-sm italic text-[#6B5344]">
                  Act {activeSkill.actNumber}
                </span>
              </div>

              <h3 className="mt-1 font-serif text-2xl font-semibold text-[#241912]">
                {activeSkill.title}
              </h3>
              <p className="mt-2 text-xs leading-6 text-[#4A3425]">{activeSkill.summary}</p>

              <div className="mt-4 flex flex-wrap gap-2">
                {activeSkill.items.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-[#4A3425]/20 bg-[#F6F0E6] px-3 py-1 text-xs font-medium text-[#241912]"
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
          SCENE 04 — PROJECTS (3D Shadow-Box Frames on Left, Catalogue on Right)
         ===================================================================== */}
      <section
        id="scene-projects"
        data-scene-index="3"
        className="story-scene relative flex min-h-[120vh] items-center px-5 py-24 sm:px-12 lg:px-20"
      >
        <div className="mx-auto w-full max-w-6xl">
          <div
            data-ui-card="true"
            className="story-reveal pointer-events-auto ml-auto w-full max-w-lg rounded-2xl border border-[#4A3425]/20 bg-[#F6F0E6]/88 p-7 shadow-xl shadow-[#4A3425]/5 backdrop-blur-md sm:p-9"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-[#9E4B3B]">
                Scene 04 · Miniature Gallery
              </p>
              <span className="inline-flex items-center gap-1.5 font-mono text-[10px] text-[#7A5C46]">
                <MousePointerClick className="h-3 w-3" />
                Klik bingkai 3D atau daftar karya
              </span>
            </div>

            <h2 className="mt-2 font-serif text-3xl font-semibold text-[#241912] sm:text-4xl">
              Karya & Eksperimen Terpilih
            </h2>
            <p className="mt-2 text-xs leading-6 text-[#5C4435]">
              Setiap panggung mini merepresentasikan solusi nyata—mulai dari deteksi penyakit
              tanaman berbasis Computer Vision hingga analisis dokumen dengan AI.
            </p>

            <div className="mt-6 divide-y divide-[#4A3425]/15 border-y border-[#4A3425]/15">
              {PROJECTS_DATA.map((proj) => (
                <button
                  key={proj.id}
                  onClick={() => onSelectProject(proj.id)}
                  className="group flex w-full cursor-pointer items-center justify-between gap-4 py-4 text-left transition hover:pl-1.5"
                >
                  <div>
                    <div className="flex items-center gap-2.5">
                      <span
                        className="font-mono text-[10px] uppercase tracking-widest"
                        style={{ color: proj.color }}
                      >
                        {proj.act}
                      </span>
                      <span className="text-xs text-[#7A5C46]">· {proj.category}</span>
                    </div>
                    <h3 className="mt-0.5 font-serif text-2xl font-semibold text-[#241912] group-hover:text-[#9E4B3B]">
                      {proj.title}
                    </h3>
                  </div>

                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#4A3425]/20 text-[#4A3425] transition group-hover:border-[#241912] group-hover:bg-[#241912] group-hover:text-[#F6F0E6]">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SCENE 05 — EXPERIENCE (3D Lantern Bridge on Right, Chronicle on Left)
         ===================================================================== */}
      <section
        id="scene-experience"
        data-scene-index="4"
        className="story-scene relative flex min-h-[120vh] items-center px-5 py-24 sm:px-12 lg:px-20"
      >
        <div className="mx-auto w-full max-w-6xl">
          <div
            data-ui-card="true"
            className="story-reveal pointer-events-auto mr-auto w-full max-w-lg rounded-2xl border border-[#4A3425]/20 bg-[#F6F0E6]/88 p-7 shadow-xl shadow-[#4A3425]/5 backdrop-blur-md sm:p-9"
          >
            <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-[#8C6548]">
              Scene 05 · Lantern Chronicle
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-[#241912] sm:text-4xl">
              Jejak Perjalanan & Pengalaman
            </h2>

            <div className="mt-6 space-y-6 border-l border-[#4A3425]/25 pl-5">
              {EXPERIENCE_DATA.map((exp) => (
                <div key={exp.id} className="relative">
                  <span className="absolute -left-[25px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-[#F6F0E6] bg-[#9E4B3B]" />
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#9E4B3B]">
                      {exp.chapter} · {exp.type}
                    </span>
                    <span className="font-mono text-[11px] text-[#7A5C46]">{exp.period}</span>
                  </div>
                  <h3 className="mt-1 font-serif text-2xl font-semibold text-[#241912]">
                    {exp.role}
                  </h3>
                  <p className="text-xs font-medium text-[#4B6478]">{exp.company}</p>
                  <p className="mt-2 text-xs leading-6 text-[#4A3425]">{exp.description}</p>
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {exp.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-[#4A3425]/15 bg-[#EFE7DA] px-2.5 py-0.5 text-[11px] text-[#4A3425]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Expandable 12 Certifications Archive */}
            <div className="mt-7 border-t border-[#4A3425]/15 pt-5">
              <button
                onClick={() => setShowCerts((prev) => !prev)}
                className="flex w-full cursor-pointer items-center justify-between text-left"
              >
                <span className="font-serif text-lg italic text-[#241912]">
                  Arsip 12 Sertifikasi & Penghargaan
                </span>
                <ChevronDown
                  className={`h-4 w-4 text-[#4A3425] transition-transform duration-300 ${
                    showCerts ? "rotate-180" : ""
                  }`}
                />
              </button>

              {showCerts && (
                <ul className="mt-4 max-h-60 space-y-2.5 overflow-y-auto pr-2">
                  {CERTIFICATES_DATA.map((cert, idx) => (
                    <li
                      key={cert.id}
                      className="flex items-baseline justify-between gap-3 border-b border-[#4A3425]/10 pb-2 text-xs"
                    >
                      <span className="text-[#241912]">
                        <span className="mr-2 font-mono text-[10px] text-[#8C6548]">
                          {String(idx + 1).padStart(2, "0")}.
                        </span>
                        {cert.title}
                        <span className="block pl-6 text-[11px] text-[#7A5C46]">
                          {cert.issuer}
                        </span>
                      </span>
                      <span className="shrink-0 font-mono text-[10px] text-[#7A5C46]">
                        {cert.date}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SCENE 06 — CONTACT (Curtain Call under the Hanging Crescent Moon)
         ===================================================================== */}
      <section
        id="scene-contact"
        data-scene-index="5"
        className="story-scene relative flex min-h-screen flex-col justify-end px-5 pb-14 pt-28 sm:px-12 lg:px-20"
      >
        <div className="mx-auto w-full max-w-4xl">
          <div
            data-ui-card="true"
            className={`story-reveal pointer-events-auto rounded-3xl border bg-[#F6F0E6]/90 p-7 text-center shadow-2xl backdrop-blur-md transition duration-500 sm:p-11 ${
              contactHighlight
                ? "border-[#9E4B3B] ring-2 ring-[#9E4B3B]/30"
                : "border-[#4A3425]/25"
            }`}
          >
            <p className="font-mono text-[10px] uppercase tracking-[0.32em] text-[#4B6478]">
              Scene 06 · Curtain Call
            </p>
            <h2 className="mt-2 font-serif text-4xl font-semibold text-[#241912] sm:text-5xl">
              Mari Menulis Babak Berikutnya
            </h2>
            <p className="mx-auto mt-3 max-w-lg text-sm leading-7 text-[#4A3425]">
              Terbuka untuk peluang kerja Full Stack / Software Engineer, kolaborasi proyek
              kreatif, maupun diskusi seputar pengembangan aplikasi web.
            </p>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="inline-flex items-center gap-2 rounded-full bg-[#241912] px-6 py-3 text-xs font-medium tracking-wide text-[#F6F0E6] transition hover:bg-[#4A3425]"
              >
                <Mail className="h-3.5 w-3.5" />
                {PERSONAL_INFO.email}
              </a>

              <button
                onClick={handleCopyEmail}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#4A3425]/30 bg-[#EFE7DA] px-4 py-3 text-xs font-medium text-[#241912] transition hover:border-[#241912]"
              >
                {copiedEmail ? (
                  <Check className="h-3.5 w-3.5 text-[#5C7A58]" />
                ) : (
                  <Copy className="h-3.5 w-3.5" />
                )}
                {copiedEmail ? "Email Tersalin" : "Salin Email"}
              </button>
            </div>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-6 border-t border-[#4A3425]/15 pt-6 text-xs font-medium text-[#4A3425]">
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 transition hover:text-[#241912]"
              >
                <GithubIcon className="h-4 w-4" />
                GitHub
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>

              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 transition hover:text-[#241912]"
              >
                <LinkedinIcon className="h-4 w-4" />
                LinkedIn
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 transition hover:text-[#241912]"
              >
                WhatsApp ({PERSONAL_INFO.phone})
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          <footer className="mt-6 flex flex-wrap items-center justify-between gap-2 px-2 font-mono text-[10px] uppercase tracking-[0.2em] text-[#7A5C46]">
            <span>© {CURRENT_YEAR} {PERSONAL_INFO.name}</span>
            <span>Crafted with Three.js · GSAP · Lenis</span>
          </footer>
        </div>
      </section>
    </main>
  );
}
