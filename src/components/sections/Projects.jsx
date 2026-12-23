import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import SectionWrapper from "./SectionWrapper";
import GlassCard from "../ui/GlassCard";
import { GithubIcon } from "../ui/Icons";
import { PROJECTS_DATA } from "../../utils/sectionData";

const grid = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.09 } },
};

const card = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } },
};

export default function Projects() {
  return (
    <SectionWrapper
      id="projects"
      index="03"
      eyebrow="Karya"
      title="Proyek terpilih"
      subtitle="Beberapa aplikasi yang saya bangun, mulai dari computer vision hingga platform web."
    >
      <motion.div
        variants={grid}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
        className="grid gap-6 md:grid-cols-2"
      >
        {PROJECTS_DATA.map((proj) => (
          <motion.div key={proj.id} variants={card}>
            <GlassCard className="flex h-full flex-col justify-between p-6">
              <div>
                <div className="flex items-center justify-between gap-4 text-xs uppercase tracking-widest text-neutral-600">
                  <span>{proj.category}</span>
                  <span>{proj.year}</span>
                </div>

                <h3 className="mt-4 font-heading text-xl font-medium text-white">{proj.title}</h3>
                <p className="mt-3 text-sm leading-7 text-neutral-400">{proj.description}</p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {proj.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-white/10 px-2.5 py-1 text-xs text-neutral-400"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-7 flex items-center gap-6 border-t border-white/10 pt-4 text-sm">
                <a
                  href={proj.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 text-neutral-400 hover:text-white"
                >
                  <GithubIcon className="w-4 h-4" />
                  Source
                </a>
                <a
                  href={proj.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-neutral-400 hover:text-white"
                >
                  Live <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </GlassCard>
          </motion.div>
        ))}
      </motion.div>
    </SectionWrapper>
  );
}
