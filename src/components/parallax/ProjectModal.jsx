import React, { useEffect, useRef } from "react";
import {
  ArrowUpRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Expand,
  Sparkles,
  X,
} from "lucide-react";
import { PROJECTS_DATA, certImageUrl } from "../../utils/sectionData";
import { GithubIcon } from "../ui/Icons";
import { TodoPreview } from "./Projects";

function ProjectLinks({ project, className = "" }) {
  const isTodo = project.id === "todo-list";
  return (
    <div className={`flex flex-wrap items-center gap-3 ${className}`}>
      {isTodo ? (
        <a
          href={project.githubUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 rounded-full bg-[#17130F] px-5 py-3 text-xs font-semibold text-[#FBF7EF] transition duration-300 hover:bg-[#C9502F]"
        >
          <GithubIcon className="h-4 w-4" />
          Lihat Repositori
        </a>
      ) : (
        <>
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[#17130F] px-5 py-3 text-xs font-semibold text-[#FBF7EF] transition duration-300 hover:bg-[#C9502F]"
          >
            Buka Live Demo
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-[#17130F]/20 px-5 py-3 text-xs font-semibold text-[#17130F] transition duration-300 hover:border-[#17130F]/60"
          >
            <GithubIcon className="h-4 w-4" />
            Source GitHub
          </a>
        </>
      )}
    </div>
  );
}

export default function ProjectModal({ project, onClose, onSelectProject }) {
  const closeButtonRef = useRef(null);
  const scrollBodyRef = useRef(null);

  useEffect(() => {
    if (!project) return undefined;
    closeButtonRef.current?.focus();
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose();
        return;
      }
      const index = PROJECTS_DATA.findIndex((item) => item.id === project.id);
      if (index === -1) return;
      if (event.key === "ArrowRight") {
        onSelectProject(PROJECTS_DATA[(index + 1) % PROJECTS_DATA.length].id);
      } else if (event.key === "ArrowLeft") {
        onSelectProject(
          PROJECTS_DATA[(index - 1 + PROJECTS_DATA.length) % PROJECTS_DATA.length].id
        );
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [project, onClose, onSelectProject]);

  useEffect(() => {
    if (scrollBodyRef.current) scrollBodyRef.current.scrollTop = 0;
  }, [project?.id]);

  if (!project) return null;

  const currentIndex = PROJECTS_DATA.findIndex((item) => item.id === project.id);
  const total = PROJECTS_DATA.length;
  const previous = PROJECTS_DATA[(currentIndex - 1 + total) % total];
  const next = PROJECTS_DATA[(currentIndex + 1) % total];
  const isPortrait = Boolean(project.isPortrait);

  return (
    <div
      className="modal-backdrop fixed inset-0 z-[70] flex items-center justify-center bg-[#090706]/85 p-3 backdrop-blur-md sm:p-6"
      role="presentation"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        className="modal-panel flex max-h-[93dvh] w-full max-w-5xl flex-col overflow-hidden rounded-[1.6rem] border border-white/15 bg-[#F8F2E8] text-[#17130F] shadow-[0_45px_130px_-25px_rgba(0,0,0,0.85)] sm:rounded-[2rem]"
        onClick={(event) => event.stopPropagation()}
      >
        {/* Top bar */}
        <div className="flex items-center justify-between gap-3 border-b border-[#17130F]/10 bg-[#FBF7EF] px-5 py-4 sm:px-7">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#17130F] px-3 py-1 font-mono text-[9.5px] font-medium uppercase tracking-[0.16em] text-[#FBF7EF]">
              <Sparkles className="h-3 w-3 text-[#E8B45A]" />
              {project.act} / {String(total).padStart(2, "0")}
            </span>
            <span className="font-mono text-[9.5px] font-medium uppercase tracking-[0.18em] text-[#7A6B5B]">
              {project.category} · {project.year}
            </span>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Tutup studi kasus"
            className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-[#17130F]/15 text-[#17130F] transition duration-300 hover:border-[#17130F] hover:bg-[#17130F] hover:text-[#FBF7EF]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Isi modal (scrollable) */}
        <div ref={scrollBodyRef} className="min-h-0 flex-1 overflow-y-auto" data-lenis-prevent>
          {/* Pratinjau visual */}
          <div className="bg-[#11100F] p-4 sm:p-7">
            {project.image ? (
              <div className="flex items-center justify-center overflow-hidden rounded-[1.35rem] border border-white/10 bg-[#0B0A09] p-3 sm:p-5">
                <img
                  key={project.id}
                  src={certImageUrl(project.image)}
                  alt={`${project.title} — pratinjau proyek`}
                  className={`w-auto rounded-xl object-contain shadow-[0_25px_55px_-22px_rgba(0,0,0,0.9)] ${
                    isPortrait ? "max-h-[52vh]" : "max-h-[50vh] max-w-full"
                  }`}
                />
              </div>
            ) : (
              <div className="mx-auto max-w-2xl py-1">
                <TodoPreview />
              </div>
            )}
          </div>

          {/* Detail proyek */}
          <div className="grid gap-8 p-6 sm:p-9 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-7">
              <p className="font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-[#B5472B]">
                Studi Kasus
              </p>
              <h2
                id="project-modal-title"
                className="mt-2.5 font-display text-[clamp(2.6rem,5vw,4.2rem)] leading-[0.94] tracking-[-0.025em]"
              >
                {project.title}
              </h2>
              <p className="mt-4 text-sm leading-7 text-[#51463C] sm:text-[15px]">
                {project.description}
              </p>
              <blockquote className="mt-5 border-l-2 border-[#C9502F]/60 pl-4 font-display text-[1.28rem] italic leading-snug text-[#3F342C]">
                “{project.story}”
              </blockquote>

              <div className="mt-6 flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-[#17130F]/10 bg-[#EFE6D8] px-3 py-1 font-mono text-[10px] font-medium text-[#4D4238]"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <ProjectLinks project={project} className="mt-7" />
            </div>

            <aside className="lg:col-span-5">
              <div className="rounded-[1.5rem] border border-[#17130F]/10 bg-[#EFE6D8]/70 p-5 sm:p-6">
                <p className="flex items-center gap-2 font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-[#7A6B5B]">
                  <Expand className="h-3.5 w-3.5 text-[#C9502F]" />
                  Hal yang Menonjol
                </p>
                <ul className="mt-4 space-y-3.5">
                  {project.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="flex items-start gap-2.5 text-[13px] leading-6 text-[#463B32]"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#4E7B4E]" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <p className="mt-4 font-mono text-[9.5px] uppercase tracking-[0.18em] text-[#7A6B5B]">
                Gunakan ← / → untuk melihat proyek lain · ESC untuk menutup
              </p>
            </aside>
          </div>
        </div>

        {/* Footer navigasi proyek */}
        <div className="flex items-center justify-between gap-3 border-t border-[#17130F]/10 bg-[#F1E8DA] px-4 py-3.5 sm:px-6">
          <button
            type="button"
            onClick={() => onSelectProject(previous.id)}
            className="group inline-flex min-w-0 items-center gap-2 rounded-full border border-[#17130F]/15 px-3.5 py-2 text-left text-xs font-medium text-[#17130F] transition duration-300 hover:border-[#17130F]/50 sm:px-4"
          >
            <ChevronLeft className="h-3.5 w-3.5 shrink-0" />
            <span className="truncate">
              <span className="hidden text-[#7A6B5B] sm:inline">Sebelumnya · </span>
              {previous.title}
            </span>
          </button>
          <span className="hidden shrink-0 font-mono text-[10px] text-[#7A6B5B] sm:inline">
            {String(currentIndex + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
          </span>
          <button
            type="button"
            onClick={() => onSelectProject(next.id)}
            className="group inline-flex min-w-0 items-center gap-2 rounded-full border border-[#17130F]/15 px-3.5 py-2 text-right text-xs font-medium text-[#17130F] transition duration-300 hover:border-[#17130F]/50 sm:px-4"
          >
            <span className="truncate">
              <span className="hidden text-[#7A6B5B] sm:inline">Berikutnya · </span>
              {next.title}
            </span>
            <ChevronRight className="h-3.5 w-3.5 shrink-0" />
          </button>
        </div>
      </div>
    </div>
  );
}
