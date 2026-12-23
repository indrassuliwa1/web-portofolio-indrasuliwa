import React, { Suspense, lazy, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Lenis from "lenis";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Expand,
  Sparkles,
  X,
} from "lucide-react";
import { PROJECTS_DATA, certImageUrl } from "../../utils/sectionData";
import { GithubIcon } from "../ui/Icons";

const DarkDimensionCanvas = lazy(() => import("./DarkDimensionCanvas"));

// Interactive fallback UI preview for projects without a static PNG screenshot yet
function InteractiveTodoPreview() {
  const [tasks, setTasks] = useState([
    { id: 1, label: "Rancang arsitektur REST API Laravel & PostgreSQL", done: true },
    { id: 2, label: "Integrasi deteksi daun MobileNetV3 pada Flutter", done: true },
    { id: 3, label: "Deploy portofolio interaktif 3D ke Vercel", done: true },
    { id: 4, label: "Siap berkontribusi sebagai Full Stack Developer", done: false },
  ]);

  const toggle = (id) => {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  };

  const completed = tasks.filter((t) => t.done).length;

  return (
    <div className="mx-auto w-full max-w-2xl rounded-xl border border-white/15 bg-[#0f121d] p-5 text-left shadow-2xl sm:p-7">
      <div className="flex items-center justify-between border-b border-white/10 pb-4">
        <div>
          <span className="font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-amber-400">
            Interactive Live Preview · Local Storage
          </span>
          <h4 className="mt-1 font-serif text-2xl font-bold text-[#F5EFE6]">
            Daily Task Workspace
          </h4>
        </div>
        <span className="rounded-full border border-amber-400/35 bg-amber-400/10 px-3 py-1 font-mono text-xs font-bold text-amber-300">
          {completed} / {tasks.length} Selesai
        </span>
      </div>

      <div className="mt-4 space-y-2.5">
        {tasks.map((task) => (
          <button
            key={task.id}
            onClick={() => toggle(task.id)}
            className={`flex w-full cursor-pointer items-center gap-3 rounded-lg border px-4 py-3 text-left text-sm transition ${
              task.done
                ? "border-emerald-500/30 bg-emerald-500/10 text-neutral-300 line-through"
                : "border-white/15 bg-white/[0.04] text-white hover:border-amber-400/50"
            }`}
          >
            <span
              className={`grid h-5 w-5 shrink-0 place-items-center rounded border ${
                task.done
                  ? "border-emerald-400 bg-emerald-500 text-black"
                  : "border-white/35 bg-transparent"
              }`}
            >
              {task.done && <Check className="h-3.5 w-3.5 stroke-[3]" />}
            </span>
            <span className="font-medium">{task.label}</span>
          </button>
        ))}
      </div>

      <p className="mt-4 text-center font-mono text-[11px] text-neutral-400">
        Klik item tugas di atas untuk mencoba interaksi secara langsung
      </p>
    </div>
  );
}

export default function ProjectsDimension({ initialProjectId, onExitDimension }) {
  const scrollProgressRef = useRef(0);
  const lenisRef = useRef(null);
  const exitTriggeredRef = useRef(false);

  const [activeIndex, setActiveIndex] = useState(0);
  const [zoomedProject, setZoomedProject] = useState(null);
  const [pullExitProgress, setPullExitProgress] = useState(0);

  // Smooth scrolling inside the Dark Dimension + automatic seamless return when scrolled to bottom
  useEffect(() => {
    window.scrollTo(0, 0);
    exitTriggeredRef.current = false;
    const enteredAt = performance.now();

    const lenis = new Lenis({
      lerp: 0.085,
      smoothWheel: true,
      syncTouch: false,
    });
    lenisRef.current = lenis;

    let rafId;
    const raf = (time) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    const updateProgress = () => {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const p = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      scrollProgressRef.current = p;

      PROJECTS_DATA.forEach((proj, idx) => {
        const el = document.getElementById(`dim-project-${proj.id}`);
        if (!el) return;
        const rect = el.getBoundingClientRect();
        if (rect.top <= window.innerHeight * 0.45 && rect.bottom >= window.innerHeight * 0.25) {
          setActiveIndex(idx);
        }
      });

      // Smoothly fill portal meter from 88% -> 98.5% scroll, then auto-return to Scene 05 (works on both desktop & mobile!)
      const portalRatio = Math.min(100, Math.max(0, ((p - 0.88) / 0.105) * 100));
      setPullExitProgress(portalRatio);

      if (
        p >= 0.985 &&
        !exitTriggeredRef.current &&
        performance.now() - enteredAt > 900
      ) {
        exitTriggeredRef.current = true;
        onExitDimension("scene-experience");
      }
    };

    lenis.on("scroll", updateProgress);
    window.addEventListener("scroll", updateProgress, { passive: true });

    // If user clicked a specific project in Scene 04, scroll directly to it after enter
    let jumpTimer;
    if (initialProjectId) {
      jumpTimer = setTimeout(() => {
        const target = document.getElementById(`dim-project-${initialProjectId}`);
        if (target && lenisRef.current) {
          lenisRef.current.scrollTo(target, { offset: -76, duration: 1.1 });
        }
      }, 260);
    }

    return () => {
      clearTimeout(jumpTimer);
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", updateProgress);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [initialProjectId, onExitDimension]);

  // Pause Lenis while zoomed lightbox is open + ESC key handler
  useEffect(() => {
    const lenis = lenisRef.current;
    if (lenis) {
      if (zoomedProject) lenis.stop();
      else lenis.start();
    }
    if (!zoomedProject) return;
    const onKey = (e) => {
      if (e.key === "Escape") setZoomedProject(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [zoomedProject]);

  const scrollToProject = (id) => {
    const el = document.getElementById(`dim-project-${id}`);
    if (!el) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(el, { offset: -76, duration: 1.0 });
    } else {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="relative min-h-screen bg-[#06070c] text-[#F2ECE4] selection:bg-[#b91c1c] selection:text-white">
      {/* 3D Stormy Dark Dimension with Eerie Marionette */}
      <Suspense fallback={<div className="fixed inset-0 z-0 bg-[#06070c]" />}>
        <DarkDimensionCanvas scrollProgressRef={scrollProgressRef} />
      </Suspense>

      {/* Dark Vignette Atmosphere */}
      <div
        className="pointer-events-none fixed inset-0 z-[2]"
        style={{
          background:
            "radial-gradient(ellipse at 50% 42%, rgba(6,7,12,0.08) 38%, rgba(4,5,9,0.72) 100%)",
        }}
      />

      {/* Sticky Top Escape & Navigation Bar */}
      <header className="fixed inset-x-0 top-0 z-30 flex items-center justify-between gap-3 px-4 py-4 sm:px-10">
        <button
          onClick={() => onExitDimension("scene-skills")}
          className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/20 bg-[#0b0d16]/85 px-4 py-2 font-sans text-xs font-semibold text-[#F5EFE6] backdrop-blur-md transition hover:border-red-400/60 hover:bg-[#1a1014]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Panggung Utama</span>
        </button>

        <div className="hidden items-center gap-2 rounded-full border border-red-500/25 bg-[#0b0d16]/80 px-4 py-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.24em] text-red-300/90 backdrop-blur-md md:flex">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-red-500" />
          <span>The Shadow Gallery · {String(activeIndex + 1).padStart(2, "0")} / 04</span>
        </div>

        <div className="flex items-center gap-1 rounded-full border border-white/15 bg-[#0b0d16]/80 p-1 backdrop-blur-md">
          {PROJECTS_DATA.map((proj, idx) => (
            <button
              key={proj.id}
              onClick={() => scrollToProject(proj.id)}
              className={`cursor-pointer rounded-full px-2.5 py-1 font-mono text-[10px] font-bold transition ${
                activeIndex === idx
                  ? "bg-red-700 text-white"
                  : "text-neutral-400 hover:text-white"
              }`}
            >
              0{idx + 1}
            </button>
          ))}
        </div>
      </header>

      {/* Main Scrollable Content */}
      <main className="relative z-10">
        {/* DARK DIMENSION HERO — Eerie Marionette looming in the storm behind */}
        <section className="relative flex min-h-[86dvh] flex-col items-center justify-between px-5 pb-12 pt-24 text-center sm:px-10">
          <div className="max-w-2xl rounded-3xl bg-[#07080e]/55 px-6 py-4 backdrop-blur-[2px]">
            <p className="font-mono text-[11px] font-bold uppercase tracking-[0.34em] text-red-400">
              Other Dimension · Act IV
            </p>
            <h1 className="mt-2 font-serif text-5xl font-bold tracking-tight text-[#F6F0E6] sm:text-7xl">
              The Shadow Gallery
            </h1>
            <p className="mt-3 font-serif text-lg italic text-neutral-300 sm:text-xl">
              Di sisi gelap panggung, setiap proyek berdiri dalam skala penuh.
            </p>
          </div>

          {/* Open center window so visitors see the eerie glowing-eyed marionette staring through the rain */}
          <div className="my-auto h-[34vh] sm:h-[40vh]" />

          <button
            onClick={() => scrollToProject(PROJECTS_DATA[0].id)}
            className="inline-flex cursor-pointer items-center gap-2.5 rounded-full border border-red-500/35 bg-[#0b0d16]/85 px-5 py-2.5 font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-[#F5EFE6] backdrop-blur-md transition hover:border-red-400 hover:bg-red-950/50"
          >
            <span>Lihat 4 Proyek Secara Detail</span>
            <ArrowDown className="h-3.5 w-3.5 animate-bounce text-red-400" />
          </button>
        </section>

        {/* GIANT PROJECT SHOWCASES FOR HR */}
        <div className="mx-auto max-w-6xl space-y-24 px-4 py-12 sm:space-y-32 sm:px-8 lg:px-10">
          {PROJECTS_DATA.map((proj, index) => (
            <article
              key={proj.id}
              id={`dim-project-${proj.id}`}
              className="overflow-hidden rounded-3xl border border-white/15 bg-[#0a0c14]/88 shadow-[0_30px_90px_rgba(0,0,0,0.85)] backdrop-blur-md"
            >
              {/* Top Meta Header Strip */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-5 py-4 sm:px-8">
                <div className="flex items-center gap-3">
                  <span className="rounded-full border border-red-500/40 bg-red-950/60 px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-widest text-red-300">
                    Exhibit 0{index + 1} / 04
                  </span>
                  <span className="font-mono text-xs font-semibold text-neutral-300">
                    {proj.category}
                  </span>
                </div>
                <span className="font-mono text-xs font-bold text-neutral-400">{proj.year}</span>
              </div>

              {proj.isPortrait && proj.image ? (
                /* PORTRAIT MOBILE APP SHOWCASE (e.g. Tomatocare AI) — Full height uncropped phone frame */
                <div className="grid items-center gap-8 p-5 sm:p-8 lg:grid-cols-12 lg:gap-10">
                  <div className="lg:col-span-6">
                    <button
                      onClick={() => setZoomedProject(proj)}
                      className="group relative mx-auto flex w-full cursor-zoom-in items-center justify-center overflow-hidden rounded-2xl border border-white/12 bg-gradient-to-b from-[#11191a] via-[#0b0e16] to-[#08090e] p-4 sm:p-6"
                    >
                      <img
                        src={certImageUrl(proj.image)}
                        alt={proj.title}
                        className="max-h-[68vh] w-auto rounded-2xl object-contain shadow-[0_20px_60px_rgba(0,0,0,0.8)] transition duration-500 group-hover:scale-[1.02]"
                      />
                      <span className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/75 px-3 py-1.5 font-mono text-[10px] font-bold uppercase tracking-wider text-white opacity-85 transition group-hover:opacity-100">
                        <Expand className="h-3 w-3" />
                        Perbesar
                      </span>
                    </button>
                  </div>

                  <div className="space-y-5 lg:col-span-6">
                    <div>
                      <h2 className="font-serif text-4xl font-bold text-[#FAF5EC] sm:text-5xl">
                        {proj.title}
                      </h2>
                      <p className="mt-3 text-sm leading-7 text-neutral-200 sm:text-base">
                        {proj.description}
                      </p>
                    </div>

                    <blockquote className="border-l-2 border-red-500/60 pl-4 font-serif text-base italic leading-relaxed text-neutral-300">
                      “{proj.story}”
                    </blockquote>

                    {proj.highlights && (
                      <ul className="space-y-2.5 pt-1">
                        {proj.highlights.map((item) => (
                          <li key={item} className="flex items-start gap-2.5 text-sm text-neutral-200">
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    <div className="flex flex-wrap gap-2 pt-1">
                      {proj.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-white/15 bg-white/[0.06] px-3 py-1 font-mono text-xs font-semibold text-neutral-200"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="flex flex-wrap items-center gap-3 pt-2">
                      <a
                        href={proj.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 rounded-full bg-[#F6F0E6] px-6 py-3 text-xs font-bold tracking-wide text-[#14110F] transition hover:bg-white"
                      >
                        Buka Live Demo
                        <ArrowUpRight className="h-4 w-4" />
                      </a>
                      <a
                        href={proj.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/5 px-5 py-3 text-xs font-bold text-white transition hover:border-white hover:bg-white/10"
                      >
                        <GithubIcon className="h-4 w-4" />
                        Source GitHub
                      </a>
                    </div>
                  </div>
                </div>
              ) : (
                /* WIDESCREEN GIANT SHOWCASE (CV Analyze, Taekwondo, To-Do) */
                <div>
                  <div className="border-b border-white/10 bg-[#07090f] p-3 sm:p-6">
                    {proj.image ? (
                      <button
                        onClick={() => setZoomedProject(proj)}
                        className="group relative block w-full cursor-zoom-in overflow-hidden rounded-2xl border border-white/12 bg-[#05060b]"
                      >
                        <img
                          src={certImageUrl(proj.image)}
                          alt={proj.title}
                          className="mx-auto max-h-[74vh] w-full object-contain transition duration-500 group-hover:scale-[1.015]"
                        />
                        <span className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-black/80 px-3.5 py-1.5 font-mono text-[10px] font-bold uppercase tracking-wider text-white shadow-lg">
                          <Expand className="h-3.5 w-3.5" />
                          Klik untuk Zoom Penuh
                        </span>
                      </button>
                    ) : (
                      <div className="py-4 sm:py-8">
                        <InteractiveTodoPreview />
                      </div>
                    )}
                  </div>

                  {/* Detailed HR Breakdown below Giant Image */}
                  <div className="grid gap-8 p-6 sm:p-9 lg:grid-cols-12">
                    <div className="space-y-4 lg:col-span-7">
                      <h2 className="font-serif text-4xl font-bold text-[#FAF5EC] sm:text-5xl">
                        {proj.title}
                      </h2>
                      <p className="text-sm leading-7 text-neutral-200 sm:text-base">
                        {proj.description}
                      </p>
                      <blockquote className="border-l-2 border-red-500/60 pl-4 font-serif text-base italic leading-relaxed text-neutral-300">
                        “{proj.story}”
                      </blockquote>
                    </div>

                    <div className="flex flex-col justify-between space-y-6 lg:col-span-5">
                      {proj.highlights && (
                        <ul className="space-y-2.5">
                          {proj.highlights.map((item) => (
                            <li key={item} className="flex items-start gap-2.5 text-sm text-neutral-200">
                              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-red-400" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      )}

                      <div>
                        <div className="flex flex-wrap gap-2">
                          {proj.technologies.map((tech) => (
                            <span
                              key={tech}
                              className="rounded-full border border-white/15 bg-white/[0.06] px-3 py-1 font-mono text-xs font-semibold text-neutral-200"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>

                        <div className="mt-5 flex flex-wrap items-center gap-3">
                          <a
                            href={proj.liveUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-2 rounded-full bg-[#F6F0E6] px-6 py-3 text-xs font-bold tracking-wide text-[#14110F] transition hover:bg-white"
                          >
                            Buka Live Demo
                            <ArrowUpRight className="h-4 w-4" />
                          </a>
                          <a
                            href={proj.githubUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/5 px-5 py-3 text-xs font-bold text-white transition hover:border-white hover:bg-white/10"
                          >
                            <GithubIcon className="h-4 w-4" />
                            Source GitHub
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </article>
          ))}
        </div>

        {/* =====================================================================
            RETURN PORTAL AT THE END — AUTOMATIC RETURN ON SCROLL TO SCENE 05
           ===================================================================== */}
        <section className="relative mt-16 flex min-h-[92dvh] flex-col items-center justify-center px-5 py-20 text-center">
          <div className="w-full max-w-2xl rounded-3xl border border-amber-300/35 bg-gradient-to-b from-[#191311]/90 to-[#271c15]/95 p-8 shadow-[0_0_90px_rgba(255,184,92,0.18)] backdrop-blur-md sm:p-12">
            <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-amber-300/35 bg-amber-400/10 px-4 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.28em] text-amber-200">
              <Sparkles className="h-3.5 w-3.5" />
              Portal Kembali Terbuka
            </div>

            <h2 className="mt-4 font-serif text-4xl font-bold text-[#FAF5EC] sm:text-5xl">
              Kembali ke Panggung Utama
            </h2>

            <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-[#E3D5C3]">
              Terus scroll ke bawah untuk otomatis kembali ke{" "}
              <strong className="text-amber-200">Babak 05 — Pengalaman</strong> dan melanjutkan
              perjalanan menuju <strong className="text-amber-200">18 Sertifikasi</strong> &{" "}
              <strong className="text-amber-200">Kontak</strong>.
            </p>

            {/* Live Scroll-to-Return Progress Bar */}
            <div className="mt-7">
              <p className="font-mono text-[10px] font-bold uppercase tracking-[0.24em] text-amber-200">
                {pullExitProgress > 5
                  ? `Menembus portal kembali... ${Math.round(pullExitProgress)}%`
                  : "Scroll ke bawah untuk otomatis keluar dimensi ↓"}
              </p>
              <div className="mx-auto mt-2.5 h-2 w-56 overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-amber-300 to-[#FAF5EC] transition-all duration-75"
                  style={{ width: `${pullExitProgress}%` }}
                />
              </div>
            </div>

            <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <button
                onClick={() => onExitDimension("scene-experience")}
                className="inline-flex w-full cursor-pointer items-center justify-center gap-2.5 rounded-full bg-[#F6F0E6] px-7 py-3.5 text-xs font-bold uppercase tracking-wider text-[#1A110B] shadow-lg transition hover:bg-amber-100 sm:w-auto"
              >
                <span>Lanjut Sekarang · Babak 05</span>
                <ArrowRight className="h-4 w-4" />
              </button>

              <button
                onClick={() => onExitDimension("scene-skills")}
                className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full border border-amber-200/30 px-5 py-3.5 text-xs font-semibold text-[#E8DEC9] transition hover:border-amber-200 hover:text-white sm:w-auto"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                Kembali ke Babak 03
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* FULLSCREEN IMAGE ZOOM LIGHTBOX */}
      <AnimatePresence>
        {zoomedProject && zoomedProject.image && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setZoomedProject(null)}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black/92 p-4 backdrop-blur-md sm:p-8"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[92vh] w-full max-w-6xl flex-col items-center"
            >
              <div className="mb-3 flex w-full items-center justify-between text-white">
                <div>
                  <span className="font-mono text-[10px] font-bold uppercase tracking-[0.24em] text-red-400">
                    {zoomedProject.act} · {zoomedProject.category}
                  </span>
                  <h3 className="font-serif text-2xl font-bold">{zoomedProject.title}</h3>
                </div>
                <button
                  onClick={() => setZoomedProject(null)}
                  aria-label="Tutup tampilan penuh"
                  className="cursor-pointer rounded-full border border-white/25 bg-white/10 p-2.5 text-white transition hover:bg-white hover:text-black"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <img
                src={certImageUrl(zoomedProject.image)}
                alt={zoomedProject.title}
                className="max-h-[80vh] w-auto rounded-xl border border-white/15 object-contain shadow-2xl"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
