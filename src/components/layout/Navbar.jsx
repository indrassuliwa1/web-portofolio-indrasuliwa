import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import Button from "../ui/Button";
import { GithubIcon, LinkedinIcon } from "../ui/Icons";
import { PERSONAL_INFO } from "../../utils/sectionData";

const NAV_ITEMS = [
  { id: "about", label: "Tentang" },
  { id: "experience", label: "Pengalaman" },
  { id: "projects", label: "Proyek" },
  { id: "certifications", label: "Sertifikasi" },
];

export default function Navbar({ activePage, setActivePage }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pendingScroll = useRef(null);
  const isHome = activePage === "home";

  useEffect(() => {
    if (activePage !== "home" || !pendingScroll.current) return;
    const id = pendingScroll.current;
    pendingScroll.current = null;
    const timer = setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    }, 350);
    return () => clearTimeout(timer);
  }, [activePage]);

  const goToSection = (id) => {
    setMobileMenuOpen(false);
    if (isHome) {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    } else {
      pendingScroll.current = id;
      setActivePage("home");
      window.scrollTo({ top: 0 });
    }
  };

  const goToPage = (page) => {
    setMobileMenuOpen(false);
    pendingScroll.current = null;
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#0a0a0a]/90">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-5 py-4 sm:px-8">
        <button
          onClick={() => goToPage("home")}
          className="flex items-center gap-3 cursor-pointer text-left"
        >
          <span className="grid h-9 w-9 place-items-center border border-white/20 font-heading text-xs font-semibold tracking-wide text-white">
            IS
          </span>
          <span className="hidden sm:block">
            <span className="block font-heading text-sm font-semibold text-white">Indra Suliwa</span>
            <span className="block text-[10px] uppercase tracking-[0.18em] text-neutral-600">
              Full Stack Developer
            </span>
          </span>
        </button>

        <nav className="hidden items-center gap-7 text-sm text-neutral-400 lg:flex">
          {isHome ? (
            <>
              <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="hover:text-white cursor-pointer">
                Beranda
              </button>
              {NAV_ITEMS.map((item) => (
                <button
                  key={item.id}
                  onClick={() => goToSection(item.id)}
                  className="hover:text-white cursor-pointer"
                >
                  {item.label}
                </button>
              ))}
            </>
          ) : (
            <button onClick={() => goToPage("home")} className="hover:text-white cursor-pointer">
              Beranda
            </button>
          )}
          <button
            onClick={() => goToPage(isHome ? "portfolio" : "home")}
            className="relative flex items-center gap-1 hover:text-white cursor-pointer"
          >
            {isHome ? "Arsip Proyek" : "Profil"}
            <ArrowUpRight className="w-3 h-3" />
            <motion.span layoutId="nav-active" className="absolute -bottom-1 left-0 right-0 h-px bg-white" />
          </button>
        </nav>

        <div className="flex items-center gap-4">
          <a
            href={PERSONAL_INFO.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="hidden sm:block text-neutral-500 hover:text-white"
          >
            <GithubIcon className="w-4 h-4" />
          </a>
          <a
            href={PERSONAL_INFO.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="hidden sm:block text-neutral-500 hover:text-white"
          >
            <LinkedinIcon className="w-4 h-4" />
          </a>
          <Button variant="primary" size="sm" onClick={() => goToSection("contact")}>
            Kontak
          </Button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden text-neutral-300"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence initial={false}>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden border-t border-white/10 lg:hidden"
          >
            <div className="mx-auto flex max-w-6xl flex-col gap-1 px-5 py-4 text-sm text-neutral-300">
              <button onClick={() => goToPage("home")} className="py-2 text-left">Beranda</button>
              <button onClick={() => goToPage(isHome ? "portfolio" : "home")} className="py-2 text-left">
                {isHome ? "Arsip Proyek" : "Profil"}
              </button>
              {isHome &&
                NAV_ITEMS.map((item) => (
                  <button key={item.id} onClick={() => goToSection(item.id)} className="py-2 text-left">
                    {item.label}
                  </button>
                ))}
              <button onClick={() => goToSection("contact")} className="py-2 text-left">Kontak</button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
