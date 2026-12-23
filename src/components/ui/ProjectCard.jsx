import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import GlassCard from "./GlassCard";
import { GithubIcon } from "./Icons";

export default function ProjectCard({ project }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.97 }}
      whileHover={{ y: -3 }}
      transition={{ duration: 0.3 }}
    >
      <GlassCard className="flex h-full flex-col justify-between p-6">
        <div>
          <p className="text-xs uppercase tracking-widest text-neutral-600">{project.category}</p>
          <h3 className="mt-3 font-heading text-lg font-medium text-white">{project.title}</h3>
          <p className="mt-3 text-sm leading-7 text-neutral-400">{project.description}</p>

          <div className="mt-5 flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span key={tag} className="rounded-md border border-white/10 px-2.5 py-1 text-xs text-neutral-400">
                {tag}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-7 flex items-center justify-between border-t border-white/10 pt-4 text-sm">
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noreferrer"
            aria-label="Source"
            className="text-neutral-400 hover:text-white"
          >
            <GithubIcon className="w-4 h-4" />
          </a>
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 text-neutral-400 hover:text-white"
          >
            Lihat proyek <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </GlassCard>
    </motion.div>
  );
}
