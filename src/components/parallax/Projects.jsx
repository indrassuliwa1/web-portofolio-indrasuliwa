import React, { useState } from "react";
import {
  ArrowUpRight,
  Check,
  CheckCircle2,
  Expand,
  Sparkles,
} from "lucide-react";
import { PROJECTS_DATA, certImageUrl } from "../../utils/sectionData";
import { useSpotlightArea } from "../../hooks/interactions";
import ContourField from "./Contours";
import SectionMarker from "./SectionMarker";
import { GithubIcon } from "../ui/Icons";

const INITIAL_TASKS = [
  { id: 1, label: "Rapikan arsitektur REST API", done: true },
  { id: 2, label: "Integrasi model computer vision", done: true },
  { id: 3, label: "Uji performa & aksesibilitas", done: false },
  { id: 4, label: "Deploy ke produksi", done: false },
];

function TechChips({ items, dark = false }) {
  return (
    <div className="flex flex-wrap gap-2">
      {items.map((tech) => (
        <span
          key={tech}
          className={`rounded-full border px-3 py-1 font-mono text-[10px] font-medium ${
            dark
              ? "border-white/15 bg-white/[0.06] text-[#EDF4E6]"
              : "border-[#14211A]/10 bg-[#DCEFC4] text-[#434F3B]"
          }`}
        >
          {tech}
        </span>
      ))}
    </div>
  );
}

export function TodoPreview() {
  const [tasks, setTasks] = useState(INITIAL_TASKS);
  const completed = tasks.filter((task) => task.done).length;

  const toggleTask = (id) => {
    setTasks((previous) =>
      previous.map((task) => (task.id === id ? { ...task, done: !task.done } : task))
    );
  };

  return (
    <div className="relative overflow-hidden rounded-[1.5rem] bg-[#14211A] p-5 text-[#EBF3DF] sm:p-6">
      <div
        className="pointer-events-none absolute -right-16 -top-20 h-52 w-52 rounded-full bg-[#93D486]/20 blur-3xl"
        aria-hidden="true"
      />
      <div className="relative flex items-center justify-between gap-3">
        <div>
          <p className="font-mono text-[9px] font-medium uppercase tracking-[0.2em] text-[#93D486]">
            Live Preview · Interaktif
          </p>
          <p className="mt-1.5 font-display text-[1.8rem] leading-none tracking-tight">
            Daily Focus
          </p>
        </div>
        <span className="shrink-0 rounded-full border border-[#93D486]/30 bg-[#93D486]/10 px-3 py-1 font-mono text-[10px] font-semibold text-[#B3E1A4]">
          {completed} / {tasks.length} selesai
        </span>
      </div>

      <div className="relative mt-4 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
        <div
          className="h-full rounded-full bg-gradient-to-r from-[#93D486] to-[#619F6B] transition-all duration-500"
          style={{ width: `${(completed / tasks.length) * 100}%` }}
        />
      </div>

      <div className="relative mt-4 space-y-2">
        {tasks.map((task) => (
          <button
            key={task.id}
            type="button"
            onClick={() => toggleTask(task.id)}
            aria-pressed={task.done}
            className={`flex w-full items-center gap-3 rounded-xl border px-3.5 py-2.5 text-left text-[12.5px] font-medium transition duration-300 ${
              task.done
                ? "border-[#93D486]/25 bg-[#93D486]/10 text-[#EBF3DF]/55"
                : "border-white/10 bg-white/[0.04] text-[#EBF3DF] hover:border-[#93D486]/45"
            }`}
          >
            <span
              className={`grid h-4.5 w-4.5 shrink-0 place-items-center rounded-[0.3rem] border transition ${
                task.done
                  ? "border-[#93D486] bg-[#93D486] text-[#14211A]"
                  : "border-white/30 bg-transparent"
              }`}
              style={{ width: "1.125rem", height: "1.125rem" }}
            >
              {task.done && <Check className="h-3 w-3 stroke-[3]" />}
            </span>
            <span className={task.done ? "line-through" : ""}>{task.label}</span>
          </button>
        ))}
      </div>

      <p className="relative mt-3.5 text-center font-mono text-[9px] uppercase tracking-[0.16em] text-[#EBF3DF]/40">
        Klik tugas untuk mencoba
      </p>
    </div>
  );
}

function ExternalLink({ href, children, className = "" }) {
  return (
    <a href={href} target="_blank" rel="noreferrer" className={className}>
      {children}
    </a>
  );
}

export default function Projects({ onOpenProject, onNavigate }) {
  const spotlightRef = useSpotlightArea();
  // Cari berdasarkan id — tidak rapuh terhadap urutan data.
  const byId = (id) => PROJECTS_DATA.find((project) => project.id === id);
  const featured = byId("tomatocare-ai") || PROJECTS_DATA[0];
  const cvProject = byId("cv-analyze") || PROJECTS_DATA[1];
  const taekwondoProject = byId("taekwondo") || PROJECTS_DATA[2];
  const todoProject = byId("todo-list") || PROJECTS_DATA[3];

  return (
    <section
      id="karya"
      aria-labelledby="karya-title"
      className="relative overflow-hidden bg-[#E7F0D9] py-20 text-[#14211A] sm:py-32 lg:py-36"
    >
      <SectionMarker number="03" label="Karya" />

      {/* Dekorasi latar: medan kontur */}
      <ContourField
        parallax="0.14"
        rings={8}
        seed={12}
        className="absolute -right-32 top-8 h-[28rem] w-[28rem] text-[#457A4C] opacity-[0.13] sm:h-[38rem] sm:w-[38rem]"
      />

      <div className="section-pad relative z-10 mx-auto w-full max-w-[1280px]">
        {/* Header */}
        <div data-reveal>
          <div className="mt-5 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
            <h2
              id="karya-title"
              className="font-display text-[clamp(2.55rem,6.4vw,5.9rem)] leading-[0.94] tracking-[-0.025em]"
            >
              Karya yang berbicara.
            </h2>
            <p className="max-w-sm text-[13.5px] leading-6 text-[#4F5C46] sm:text-sm sm:leading-7 lg:pb-2">
              Dari computer vision hingga platform komunitas—setiap proyek adalah lapisan
              yang menyelesaikan masalah nyata.
            </p>
          </div>
        </div>

        {/* Bento proyek */}
        <div ref={spotlightRef} className="mt-9 grid grid-cols-1 gap-5 sm:mt-16 sm:gap-6 lg:grid-cols-12 lg:gap-x-7 lg:gap-y-7">
          {/* ---------------- PROYEK UNGGULAN: TOMATOCARE AI ---------------- */}
          <article
            data-reveal
            data-parallax-scope
            className="spotlight group relative overflow-hidden rounded-[2rem] border border-white/10 bg-[#15291D] text-[#EBF3DF] shadow-[0_45px_90px_-45px_rgba(26,46,30,0.6)] lg:col-span-12"
          >
            <span className="crop-marks" aria-hidden="true" />
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "radial-gradient(ellipse 55% 65% at 20% 48%, rgba(147,212,134,0.16), transparent 65%), radial-gradient(ellipse 45% 50% at 94% 6%, rgba(147,212,134,0.13), transparent 60%)",
              }}
              aria-hidden="true"
            />
            <div className="relative grid gap-0 lg:grid-cols-12">
              {/* Visual ponsel */}
              <div className="relative flex items-center justify-center overflow-hidden px-5 pb-2 pt-7 sm:px-10 sm:pt-12 lg:col-span-5 lg:min-h-[680px] lg:px-8 lg:py-14">
                <div
                  data-parallax="0.12"
                  className="pointer-events-none absolute -left-10 top-16 h-52 w-52 rounded-full border border-[#93D486]/15"
                  aria-hidden="true"
                />
                <div
                  data-parallax="0.08"
                  className="pointer-events-none absolute -right-20 bottom-4 h-64 w-64 rounded-full bg-[#93D486]/10 blur-2xl"
                  aria-hidden="true"
                />

                <button
                  type="button"
                  onClick={() => onOpenProject(featured.id)}
                  aria-label={`Lihat studi kasus ${featured.title}`}
                  className="group/img relative block w-[225px] cursor-zoom-in sm:w-full sm:max-w-[300px]"
                >
                  <div className="relative aspect-[439/830] overflow-hidden rounded-[1.9rem] border border-white/10 bg-[#0E1B13] shadow-[0_35px_70px_-22px_rgba(0,0,0,0.8)]">
                    <div
                      data-parallax="0.045"
                      className="absolute inset-0 flex items-center justify-center p-3"
                    >
                      <img
                        src={certImageUrl(featured.image)}
                        alt={`${featured.title} — tampilan aplikasi di ponsel`}
                        loading="lazy"
                        className="max-h-[90%] max-w-[94%] rounded-[1.3rem] object-contain shadow-[0_20px_45px_-20px_rgba(0,0,0,0.9)] transition-transform duration-700 group-hover/img:scale-[1.035]"
                      />
                    </div>
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-black/65 to-transparent px-5 pb-4 pt-10">
                      <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-white/70">
                        Klik untuk studi kasus
                      </span>
                      <span className="grid h-7 w-7 place-items-center rounded-full border border-white/20 bg-white/10 text-white backdrop-blur-md">
                        <Expand className="h-3 w-3" />
                      </span>
                    </div>
                  </div>
                </button>

                <div
                  data-parallax="0.1"
                  className="pointer-events-none absolute left-3 top-6 z-10 sm:left-8 lg:left-8 lg:top-14"
                >
                  <span className="animate-float inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#0D1D14]/80 px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.16em] text-[#BCE49E] backdrop-blur-md">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#93D486]" />
                    MobileNetV3
                  </span>
                </div>
                <div
                  data-parallax="0.08"
                  className="pointer-events-none absolute bottom-7 right-3 z-10 sm:right-8 lg:bottom-20 lg:right-8"
                >
                  <span
                    className="animate-float hidden items-center gap-1.5 rounded-full border border-white/15 bg-[#0D1D14]/80 px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.16em] text-[#BEE6B0] backdrop-blur-md sm:inline-flex"
                    style={{ animationDelay: "-2.6s" }}
                  >
                    IoT Telemetry
                  </span>
                </div>
              </div>

              {/* Detail proyek unggulan */}
              <div className="flex flex-col justify-center p-6 sm:p-10 lg:col-span-7 lg:py-14 lg:pl-8 lg:pr-14">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-2 rounded-full border border-[#93D486]/30 bg-[#93D486]/10 px-3.5 py-1.5 font-mono text-[9.5px] uppercase tracking-[0.18em] text-[#BCE49E]">
                    <Sparkles className="h-3 w-3" />
                    Proyek Unggulan
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/40">
                    {featured.act} · {featured.year}
                  </span>
                </div>

                <p className="mt-6 font-mono text-[10px] uppercase tracking-[0.22em] text-[#93D486]">
                  {featured.category}
                </p>
                <h3 className="mt-2.5 font-display text-[clamp(2.65rem,5.4vw,5rem)] leading-[0.92] tracking-[-0.03em]">
                  Tomatocare <span className="italic text-[#93D486]">AI</span>
                </h3>

                <p className="mt-4 text-[13.5px] leading-6 text-[#D9ECCB] sm:mt-5 sm:text-[15px] sm:leading-7">
                  {featured.description}
                </p>

                <blockquote className="mt-4 max-w-xl border-l-2 border-[#93D486]/60 pl-4 font-display text-[1.15rem] italic leading-snug text-[#EAF4DA]/85 sm:mt-5 sm:text-[1.28rem]">
                  “{featured.story}”
                </blockquote>

                <ul className="mt-5 space-y-2.5 sm:mt-6">
                  {featured.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="flex items-start gap-2.5 text-[12.5px] leading-5 text-[#DCEFC4] sm:text-[13.5px] sm:leading-6"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#93D486]" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 sm:mt-6">
                  <TechChips items={featured.technologies} dark />
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-2.5 sm:mt-8 sm:gap-3">
                  <ExternalLink
                    href={featured.liveUrl}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#EBF3DF] px-5 py-3 text-xs font-semibold text-[#15291D] transition duration-300 hover:bg-white sm:w-auto"
                  >
                    Buka Live Demo
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </ExternalLink>
                  <button
                    type="button"
                    onClick={() => onOpenProject(featured.id)}
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-white/20 px-5 py-3 text-xs font-semibold text-[#EBF3DF] transition duration-300 hover:border-[#93D486] hover:text-[#BCE49E] sm:flex-none"
                  >
                    <Expand className="h-3 w-3" />
                    Studi Kasus
                  </button>
                  <ExternalLink
                    href={featured.githubUrl}
                    className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/20 text-[#EBF3DF] transition duration-300 hover:border-[#93D486] hover:text-[#BCE49E]"
                  >
                    <span className="sr-only">GitHub {featured.title}</span>
                    <GithubIcon className="h-4 w-4" />
                  </ExternalLink>
                </div>
              </div>
            </div>
          </article>

          {/* ---------------- CV ANALYZE WITH AI ---------------- */}
          <article
            data-reveal
            data-reveal-delay="0.04"
            data-parallax-scope
            className="spotlight spotlight-ink group flex flex-col overflow-hidden rounded-[2rem] border border-[#14211A]/10 bg-[#F4F9EC] p-3 shadow-[0_35px_70px_-48px_rgba(36,56,36,0.45)] lg:col-span-7 lg:col-start-1 lg:row-start-2"
          >
            <button
              type="button"
              onClick={() => onOpenProject(cvProject.id)}
              aria-label={`Lihat studi kasus ${cvProject.title}`}
              className="relative block aspect-[16/10] w-full cursor-zoom-in overflow-hidden rounded-[1.5rem] bg-[#121F16]"
            >
              <div
                data-parallax="0.04"
                className="absolute inset-0 flex items-center justify-center p-4 sm:p-6"
              >
                <img
                  src={certImageUrl(cvProject.image)}
                  alt={`${cvProject.title} — tampilan dasbor evaluasi AI`}
                  loading="lazy"
                  className="max-h-full max-w-full rounded-xl object-contain shadow-[0_22px_45px_-20px_rgba(0,0,0,0.85)] transition-transform duration-700 group-hover:scale-[1.025]"
                />
              </div>
              <span className="pointer-events-none absolute left-4 top-4 rounded-full border border-white/15 bg-black/55 px-3 py-1 font-mono text-[9px] uppercase tracking-[0.16em] text-white/85 backdrop-blur-md">
                {cvProject.act} · {cvProject.year}
              </span>
              <span className="pointer-events-none absolute right-4 top-4 grid h-8 w-8 place-items-center rounded-full border border-white/20 bg-black/45 text-white opacity-0 backdrop-blur-md transition duration-300 group-hover:opacity-100">
                <Expand className="h-3.5 w-3.5" />
              </span>
            </button>

            <div className="flex flex-1 flex-col px-3 pb-3 pt-6 sm:px-5 sm:pb-4 sm:pt-7">
              <div className="flex items-center justify-between gap-3">
                <span className="font-mono text-[9.5px] uppercase tracking-[0.2em] text-[#3F7A49]">
                  {cvProject.category}
                </span>
                <span className="font-mono text-[9.5px] uppercase tracking-[0.18em] text-[#14211A]/35">
                  {cvProject.act}
                </span>
              </div>
              <h3 className="mt-2 font-display text-[clamp(1.95rem,3.4vw,3rem)] leading-[0.98] tracking-[-0.02em]">
                {cvProject.title}
              </h3>
              <p className="mt-3 max-w-xl text-[13.5px] leading-6 text-[#4F5C46] sm:text-sm sm:leading-7">
                {cvProject.description}
              </p>
              <div className="mt-5">
                <TechChips items={cvProject.technologies} />
              </div>

              <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-[#14211A]/10 pt-5 text-xs font-semibold sm:mt-6">
                <ExternalLink
                  href={cvProject.liveUrl}
                  className="inline-flex items-center gap-1.5 text-[#14211A] transition hover:text-[#3F7A49]"
                >
                  Live Demo
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </ExternalLink>
                <button
                  type="button"
                  onClick={() => onOpenProject(cvProject.id)}
                  className="inline-flex items-center gap-1.5 text-[#14211A] transition hover:text-[#3F7A49]"
                >
                  Studi Kasus
                  <Expand className="h-3 w-3" />
                </button>
                <ExternalLink
                  href={cvProject.githubUrl}
                  className="ml-auto inline-flex items-center gap-1.5 text-[#475340] transition hover:text-[#3F7A49]"
                >
                  <GithubIcon className="h-4 w-4" />
                  GitHub
                </ExternalLink>
              </div>
            </div>
          </article>

          {/* ---------------- WEBSITE TAEKWONDO ---------------- */}
          <article
            data-reveal
            data-reveal-delay="0.08"
            data-parallax-scope
            className="spotlight group flex flex-col overflow-hidden rounded-[2rem] border border-white/10 bg-[#13211A] p-3 text-[#EBF3DF] shadow-[0_40px_80px_-45px_rgba(18,34,22,0.7)] lg:col-span-5 lg:col-start-8 lg:row-start-2 lg:mt-16"
          >
            <button
              type="button"
              onClick={() => onOpenProject(taekwondoProject.id)}
              aria-label={`Lihat studi kasus ${taekwondoProject.title}`}
              className="relative block aspect-[16/10] w-full cursor-zoom-in overflow-hidden rounded-[1.5rem] bg-[#0E1811]"
            >
              <div
                data-parallax="0.04"
                className="absolute inset-0 flex items-center justify-center p-3 sm:p-5"
              >
                <img
                  src={certImageUrl(taekwondoProject.image)}
                  alt={`${taekwondoProject.title} — tampilan landing page`}
                  loading="lazy"
                  className="max-h-full max-w-full rounded-xl object-contain shadow-[0_22px_45px_-20px_rgba(0,0,0,0.9)] transition-transform duration-700 group-hover:scale-[1.025]"
                />
              </div>
              <span className="pointer-events-none absolute left-4 top-4 rounded-full border border-white/15 bg-black/55 px-3 py-1 font-mono text-[9px] uppercase tracking-[0.16em] text-white/85 backdrop-blur-md">
                {taekwondoProject.act} · {taekwondoProject.year}
              </span>
              <span className="pointer-events-none absolute right-4 top-4 grid h-8 w-8 place-items-center rounded-full border border-white/20 bg-black/45 text-white opacity-0 backdrop-blur-md transition duration-300 group-hover:opacity-100">
                <Expand className="h-3.5 w-3.5" />
              </span>
            </button>

            <div className="flex flex-1 flex-col px-3 pb-3 pt-6 sm:px-5 sm:pb-4 sm:pt-7">
              <div className="flex items-center justify-between gap-3">
                <span className="font-mono text-[9.5px] uppercase tracking-[0.2em] text-[#C9EC8F]">
                  {taekwondoProject.category}
                </span>
                <span className="font-mono text-[9.5px] uppercase tracking-[0.18em] text-white/35">
                  {taekwondoProject.act}
                </span>
              </div>
              <h3 className="mt-2 font-display text-[clamp(1.95rem,3.4vw,3rem)] leading-[0.98] tracking-[-0.02em]">
                {taekwondoProject.title}
              </h3>
              <p className="mt-3 text-[13.5px] leading-6 text-white/65 sm:text-sm sm:leading-7">
                {taekwondoProject.description}
              </p>
              <div className="mt-5">
                <TechChips items={taekwondoProject.technologies} dark />
              </div>

              <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-white/10 pt-5 text-xs font-semibold sm:mt-6">
                <ExternalLink
                  href={taekwondoProject.liveUrl}
                  className="inline-flex items-center gap-1.5 text-[#C9EC8F] transition hover:text-white"
                >
                  Live Demo
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </ExternalLink>
                <button
                  type="button"
                  onClick={() => onOpenProject(taekwondoProject.id)}
                  className="inline-flex items-center gap-1.5 text-[#EBF3DF] transition hover:text-[#C9EC8F]"
                >
                  Studi Kasus
                  <Expand className="h-3 w-3" />
                </button>
                <ExternalLink
                  href={taekwondoProject.githubUrl}
                  className="ml-auto inline-flex items-center gap-1.5 text-white/60 transition hover:text-white"
                >
                  <GithubIcon className="h-4 w-4" />
                  GitHub
                </ExternalLink>
              </div>
            </div>
          </article>

          {/* ---------------- INTERACTIVE TO-DO LIST ---------------- */}
          <article
            data-reveal
            data-reveal-delay="0.05"
            className="spotlight spotlight-ink group flex flex-col overflow-hidden rounded-[2rem] border border-[#14211A]/10 bg-[#F4F9EC] p-3 shadow-[0_35px_70px_-48px_rgba(36,56,36,0.45)] lg:col-span-5 lg:col-start-1 lg:row-start-3"
          >
            <TodoPreview />

            <div className="flex flex-1 flex-col px-3 pb-3 pt-6 sm:px-5 sm:pb-4 sm:pt-7">
              <div className="flex items-center justify-between gap-3">
                <span className="font-mono text-[9.5px] uppercase tracking-[0.2em] text-[#3F7A49]">
                  {todoProject.category}
                </span>
                <span className="font-mono text-[9.5px] uppercase tracking-[0.18em] text-[#14211A]/35">
                  {todoProject.act} · {todoProject.year}
                </span>
              </div>
              <h3 className="mt-2 font-display text-[clamp(1.95rem,3.4vw,3rem)] leading-[0.98] tracking-[-0.02em]">
                {todoProject.title}
              </h3>
              <p className="mt-3 text-[13.5px] leading-6 text-[#4F5C46] sm:text-sm sm:leading-7">{todoProject.description}</p>
              <div className="mt-5">
                <TechChips items={todoProject.technologies} />
              </div>

              <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-[#14211A]/10 pt-5 text-xs font-semibold sm:mt-6">
                <button
                  type="button"
                  onClick={() => onOpenProject(todoProject.id)}
                  className="inline-flex items-center gap-1.5 text-[#14211A] transition hover:text-[#3F7A49]"
                >
                  Studi Kasus
                  <Expand className="h-3 w-3" />
                </button>
                <ExternalLink
                  href={todoProject.githubUrl}
                  className="ml-auto inline-flex items-center gap-1.5 text-[#475340] transition hover:text-[#3F7A49]"
                >
                  <GithubIcon className="h-4 w-4" />
                  GitHub
                </ExternalLink>
              </div>
            </div>
          </article>

          {/* ---------------- KARTU AJAKAN KOLABORASI ---------------- */}
          <div
            data-reveal
            data-reveal-delay="0.1"
            className="spotlight relative flex min-h-[380px] flex-col justify-between overflow-hidden rounded-[2rem] bg-[#457A4C] p-6 text-[#F4F9EC] shadow-[0_40px_80px_-45px_rgba(42,74,48,0.75)] sm:min-h-[430px] sm:p-10 lg:col-span-7 lg:col-start-6 lg:row-start-3"
          >
            <div
              data-parallax="0.12"
              className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full border border-white/20"
              aria-hidden="true"
            />
            <div
              data-parallax="0.08"
              className="pointer-events-none absolute -right-6 -top-10 h-44 w-44 rounded-full border border-white/15"
              aria-hidden="true"
            />
            <div
              data-parallax="0.16"
              className="pointer-events-none absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-[#A9DE99]/30 blur-3xl"
              aria-hidden="true"
            />

            <div className="relative flex items-center justify-between gap-4">
              <span className="font-mono text-[10px] font-medium uppercase tracking-[0.22em] text-white/80">
                Kolaborasi &amp; Peluang
              </span>
              <Sparkles className="h-5 w-5 text-[#C8EBB4]" />
            </div>

            <div className="relative mt-6 sm:mt-8">
              <h3 className="max-w-[34rem] font-display text-[clamp(2.25rem,4.8vw,4.3rem)] leading-[0.95] tracking-[-0.025em]">
                Punya ide atau peluang?{" "}
                <span className="italic text-[#C8EBB4]">Mari wujudkan bersama.</span>
              </h3>
              <p className="mt-4 max-w-md text-[13.5px] leading-6 text-white/80 sm:mt-5 sm:text-sm sm:leading-7">
                Terbuka untuk peran Full Stack / Software Engineer, proyek freelance, maupun
                kolaborasi kreatif yang berdampak.
              </p>
            </div>

            <div className="relative mt-6 flex flex-wrap items-center gap-x-5 gap-y-4 sm:mt-8">
              <button
                type="button"
                onClick={() => onNavigate("kontak")}
                className="group inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-[#F4F9EC] px-6 py-3.5 text-xs font-semibold text-[#14211A] shadow-[0_18px_35px_-18px_rgba(32,56,34,0.6)] transition duration-300 hover:bg-white sm:w-auto"
              >
                Mulai Diskusi
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
              <span className="inline-flex items-center gap-2 font-mono text-[9.5px] uppercase tracking-[0.18em] text-white/75">
                <span className="h-1.5 w-1.5 rounded-full bg-[#C8EBB4]" />
                Bandung · Remote / On-site
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
