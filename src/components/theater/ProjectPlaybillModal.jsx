import React, { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";
import { GithubIcon } from "../ui/Icons";

export default function ProjectPlaybillModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return;
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          data-modal-root="true"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#241912]/45 p-4 backdrop-blur-sm sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-xl rounded-2xl border border-[#4A3425]/30 bg-[#F6F0E6] p-6 text-[#241912] shadow-2xl sm:p-9"
          >
            {/* Inner ornamental hairline frame */}
            <div className="pointer-events-none absolute inset-3 rounded-xl border border-[#4A3425]/15" />

            <div className="relative">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span
                    className="font-mono text-[11px] font-medium uppercase tracking-[0.24em]"
                    style={{ color: project.color }}
                  >
                    Exhibition {project.act} · {project.year}
                  </span>
                  <h3 className="mt-1.5 font-serif text-3xl font-semibold leading-tight text-[#241912] sm:text-4xl">
                    {project.title}
                  </h3>
                  <p className="mt-1 font-serif text-base italic text-[#6B5344]">
                    {project.category}
                  </p>
                </div>

                <button
                  onClick={onClose}
                  aria-label="Tutup detail proyek"
                  className="cursor-pointer rounded-full border border-[#4A3425]/25 p-2 text-[#4A3425] transition hover:bg-[#4A3425] hover:text-[#F6F0E6]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="my-5 h-px w-full bg-[#4A3425]/15" />

              <p className="text-sm leading-7 text-[#3B2B20]">{project.description}</p>

              {project.story && (
                <blockquote className="mt-4 border-l-2 border-[#9E4B3B]/50 pl-4 font-serif text-base italic leading-relaxed text-[#5C4435]">
                  “{project.story}”
                </blockquote>
              )}

              <div className="mt-6">
                <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#7A5C46]">
                  Instruments & Stack
                </p>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-[#4A3425]/20 bg-[#EFE7DA] px-3 py-1 text-xs text-[#3B2B20]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3 pt-1">
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#241912] px-5 py-2.5 text-xs font-medium tracking-wide text-[#F6F0E6] transition hover:bg-[#4A3425]"
                >
                  Kunjungi Karya Live
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>

                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[#4A3425]/30 px-5 py-2.5 text-xs font-medium text-[#241912] transition hover:border-[#241912] hover:bg-[#EFE7DA]"
                >
                  <GithubIcon className="h-3.5 w-3.5" />
                  Kode Sumber GitHub
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
