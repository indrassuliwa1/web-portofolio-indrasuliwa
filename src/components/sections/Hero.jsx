import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Button from "../ui/Button";
import { GithubIcon } from "../ui/Icons";
import { ABOUT_DATA, PERSONAL_INFO } from "../../utils/sectionData";

const year = new Date().getFullYear();

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
};

const item = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
};

const facts = [
  ["Lokasi", PERSONAL_INFO.location],
  ["Fokus", "Web & Full Stack Development"],
  ["Pendidikan", ABOUT_DATA.education.degree],
  ["Status", PERSONAL_INFO.availability],
];

export default function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const panelY = useTransform(scrollYProgress, [0, 1], [0, 60]);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <motion.section
      ref={ref}
      id="hero"
      variants={container}
      initial="hidden"
      animate="visible"
      className="grid gap-14 py-20 md:py-28 lg:grid-cols-12 lg:items-center"
    >
      <div className="space-y-7 lg:col-span-7">
        <motion.p
          variants={item}
          className="flex items-center gap-3 text-xs uppercase tracking-[0.25em] text-neutral-500"
        >
          <span className="h-px w-8 bg-white/30" />
          Portofolio · {year}
        </motion.p>

        <motion.h1
          variants={item}
          className="font-heading text-5xl font-semibold leading-[1.05] tracking-tight text-white sm:text-6xl lg:text-7xl"
        >
          {PERSONAL_INFO.headline}
        </motion.h1>

        <motion.p variants={item} className="text-xl text-neutral-300 md:text-2xl">
          {PERSONAL_INFO.role}
        </motion.p>

        <motion.p variants={item} className="max-w-2xl text-base leading-8 text-neutral-400">
          {PERSONAL_INFO.subtitle}
        </motion.p>

        <motion.div variants={item} className="flex flex-wrap items-center gap-3 pt-1">
          <Button variant="primary" onClick={() => scrollTo("projects")}>
            Lihat Proyek
          </Button>
          <Button variant="outline" onClick={() => scrollTo("contact")}>
            Hubungi Saya
          </Button>
          <a
            href={PERSONAL_INFO.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm text-neutral-400 hover:text-white"
          >
            <GithubIcon className="w-4 h-4" />
            GitHub
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </motion.div>
      </div>

      <motion.aside
        style={{ y: panelY }}
        className="lg:col-span-5 lg:justify-self-end lg:w-full lg:max-w-sm"
      >
        <dl className="border-t border-white/10">
          {facts.map(([label, value]) => (
            <div key={label} className="flex justify-between gap-6 border-b border-white/10 py-4">
              <dt className="text-xs uppercase tracking-widest text-neutral-600">{label}</dt>
              <dd className="text-right text-sm text-neutral-300">{value}</dd>
            </div>
          ))}
        </dl>
      </motion.aside>
    </motion.section>
  );
}
