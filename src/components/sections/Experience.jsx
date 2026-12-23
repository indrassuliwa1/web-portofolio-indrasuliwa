import React from "react";
import { motion } from "framer-motion";
import SectionWrapper from "./SectionWrapper";
import { EXPERIENCE_DATA } from "../../utils/sectionData";

const list = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.09 } },
};

const entry = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } },
};

export default function Experience() {
  return (
    <SectionWrapper
      id="experience"
      index="02"
      eyebrow="Pengalaman"
      title="Riwayat profesional"
      subtitle="Peran, program, dan kontribusi yang telah saya jalani."
    >
      <motion.div
        variants={list}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
        className="border-t border-white/10"
      >
        {EXPERIENCE_DATA.map((item) => (
          <motion.div
            key={item.company + item.role}
            variants={entry}
            className="grid gap-4 border-b border-white/10 py-7 md:grid-cols-12 md:gap-8"
          >
            <div className="md:col-span-3">
              <p className="text-sm text-neutral-300">{item.period}</p>
              <p className="mt-2 text-xs uppercase tracking-widest text-neutral-600">{item.type}</p>
            </div>

            <div className="md:col-span-6">
              <h3 className="font-heading text-lg font-medium text-white">{item.role}</h3>
              <p className="mt-1 text-sm text-neutral-400">{item.company}</p>
              <p className="mt-3 text-sm leading-7 text-neutral-400">{item.description}</p>
            </div>

            <div className="flex flex-wrap gap-2 md:col-span-3 md:justify-end">
              {item.technologies.map((tech) => (
                <span
                  key={tech}
                  className="h-fit rounded-md border border-white/10 px-2.5 py-1 text-xs text-neutral-400"
                >
                  {tech}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </motion.div>
    </SectionWrapper>
  );
}
