import React, { useState, useMemo } from "react";
import { AnimatePresence, motion } from "framer-motion";
import SearchBar from "../components/ui/SearchBar";
import ProjectCard from "../components/ui/ProjectCard";
import ContactSection from "../components/ui/ContactSection";
import { useDebounce } from "../hooks/useDebounce";
import { PORTFOLIO_PROJECTS, CATEGORIES } from "../utils/portfolioData";

export default function Portfolio() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("Semua");
  const debouncedSearch = useDebounce(searchQuery, 200);

  const projects = useMemo(() => {
    return PORTFOLIO_PROJECTS.filter((p) => {
      const matchCat = activeCategory === "Semua" || p.category === activeCategory;
      const q = debouncedSearch.toLowerCase().trim();
      const matchQuery =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.tags.some((tag) => tag.toLowerCase().includes(q));
      return matchCat && matchQuery;
    });
  }, [debouncedSearch, activeCategory]);

  return (
    <div className="mx-auto max-w-6xl px-5 pb-24 sm:px-8">
      <motion.header
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="border-b border-white/10 py-16 md:py-24"
      >
        <p className="text-xs uppercase tracking-[0.25em] text-neutral-500">Arsip Proyek</p>
        <h1 className="mt-5 font-heading text-4xl font-semibold tracking-tight text-white md:text-5xl">
          Semua Proyek
        </h1>
        <p className="mt-4 max-w-2xl text-sm leading-7 text-neutral-400 md:text-base">
          Kumpulan aplikasi, eksperimen, dan alat yang saya kembangkan. Gunakan pencarian atau
          filter untuk menemukan proyek yang relevan.
        </p>
      </motion.header>

      <section className="space-y-10 py-12">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <SearchBar
            value={searchQuery}
            onChange={setSearchQuery}
            placeholder="Cari proyek, teknologi, atau kata kunci..."
          />
          <div className="flex flex-wrap justify-center gap-2 lg:justify-end">
            {CATEGORIES.map((cat) => (
              <motion.button
                key={cat}
                whileTap={{ scale: 0.97 }}
                onClick={() => setActiveCategory(cat)}
                className={`cursor-pointer rounded-md border px-3.5 py-1.5 text-xs transition-colors ${
                  activeCategory === cat
                    ? "border-white/30 bg-white text-black"
                    : "border-white/10 text-neutral-400 hover:border-white/25 hover:text-white"
                }`}
              >
                {cat}
              </motion.button>
            ))}
          </div>
        </div>

        <motion.div layout className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {projects.map((proj) => (
              <ProjectCard key={proj.id} project={proj} />
            ))}
          </AnimatePresence>
        </motion.div>

        {projects.length === 0 && (
          <p className="py-16 text-center text-sm text-neutral-500">
            Tidak ada proyek yang cocok dengan pencarian Anda.
          </p>
        )}
      </section>

      <ContactSection />
    </div>
  );
}
