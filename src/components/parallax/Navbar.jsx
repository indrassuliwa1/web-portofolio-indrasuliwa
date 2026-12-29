import React, { useEffect } from "react";
import { ArrowUpRight, Mail, MapPin, Menu, X } from "lucide-react";
import { MENU_ITEMS, NAV_ITEMS, PERSONAL_INFO } from "../../utils/sectionData";
import { GithubIcon, LinkedinIcon } from "../ui/Icons";

export default function Navbar({ activeSection, onNavigate, menuOpen, onToggleMenu }) {
  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKeyDown = (event) => {
      if (event.key === "Escape") onToggleMenu(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen, onToggleMenu]);

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6 sm:pt-5">
        <div className="pointer-events-auto mx-auto flex max-w-[1320px] items-center justify-between gap-3">
          {/* Logo */}
          <button
            type="button"
            onClick={() => onNavigate("beranda")}
            aria-label="Kembali ke beranda"
            className="flex items-center gap-2.5 rounded-full border border-[#17130F]/10 bg-[#FBF7EF]/90 py-2 pl-2 pr-4 shadow-[0_10px_30px_-14px_rgba(23,19,15,0.35)] backdrop-blur-xl transition duration-300 hover:bg-[#FBF7EF]"
          >
            <span className="grid h-7 w-7 place-items-center rounded-full bg-[#17130F] font-display text-[1.05rem] italic leading-none text-[#FBF7EF]">
              I
            </span>
            <span className="font-display text-[1.3rem] leading-none tracking-tight text-[#17130F]">
              Indra<span className="text-[#D65A3A]">.</span>
            </span>
          </button>

          {/* Navigasi utama (desktop) */}
          <nav
            aria-label="Navigasi utama"
            className="hidden items-center gap-0.5 rounded-full border border-[#17130F]/10 bg-[#FBF7EF]/85 p-1.5 shadow-[0_10px_30px_-16px_rgba(23,19,15,0.35)] backdrop-blur-xl lg:flex"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onNavigate(item.id)}
                  aria-current={isActive ? "page" : undefined}
                  className={`rounded-full px-4 py-2 text-xs font-medium transition duration-300 ${
                    isActive
                      ? "bg-[#17130F] text-[#FBF7EF] shadow-sm"
                      : "text-[#4A4037] hover:bg-[#17130F]/5 hover:text-[#17130F]"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* CTA + tombol menu mobile */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onNavigate("kontak")}
              aria-current={activeSection === "kontak" ? "page" : undefined}
              className={`group hidden items-center gap-1.5 rounded-full bg-[#D65A3A] px-5 py-2.5 text-xs font-semibold text-[#FBF7EF] shadow-[0_12px_28px_-14px_rgba(214,90,58,0.85)] transition duration-300 hover:bg-[#B84428] sm:inline-flex ${
                activeSection === "kontak"
                  ? "ring-2 ring-[#D65A3A]/50 ring-offset-2 ring-offset-transparent"
                  : ""
              }`}
            >
              Mari Bicara
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>

            <button
              type="button"
              onClick={() => onToggleMenu(!menuOpen)}
              aria-label={menuOpen ? "Tutup menu" : "Buka menu navigasi"}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              className="grid h-11 w-11 place-items-center rounded-full border border-[#17130F]/10 bg-[#FBF7EF]/90 text-[#17130F] shadow-[0_10px_30px_-16px_rgba(23,19,15,0.4)] backdrop-blur-xl transition duration-300 hover:bg-[#FBF7EF] lg:hidden"
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Overlay menu mobile & tablet */}
      {menuOpen && (
        <div
          id="mobile-navigation"
          className="mobile-menu fixed inset-0 z-[45] flex flex-col overflow-y-auto bg-[#0C1018] px-6 pb-10 pt-28 text-[#F7F1E7] lg:hidden"
          data-lenis-prevent
        >
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse 70% 45% at 85% 0%, rgba(214,90,58,0.28), transparent 65%), radial-gradient(ellipse 65% 45% at 0% 100%, rgba(232,180,90,0.14), transparent 65%)",
            }}
            aria-hidden="true"
          />
          <div
            className="text-stroke-paper pointer-events-none absolute -right-4 bottom-8 select-none font-display text-[34vw] italic leading-none"
            aria-hidden="true"
          >
            IS
          </div>

          <div className="relative flex flex-1 flex-col">
            <p className="eyebrow text-[#E8B45A]">Navigasi</p>

            <nav aria-label="Navigasi mobile" className="mt-4 flex flex-col">
              {MENU_ITEMS.map((item, index) => {
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onNavigate(item.id)}
                    style={{ animationDelay: `${70 + index * 45}ms` }}
                    className="mobile-menu-item group flex items-center justify-between border-b border-white/10 py-3.5 text-left"
                  >
                    <span className="flex items-baseline gap-4">
                      <span
                        className={`font-mono text-[10px] ${
                          isActive ? "text-[#E8B45A]" : "text-[#F7F1E7]/40"
                        }`}
                      >
                        {item.number}
                      </span>
                      <span
                        className={`font-display text-[2.15rem] leading-none transition-colors sm:text-[2.6rem] ${
                          isActive ? "text-[#E8B45A]" : "text-[#F7F1E7] group-hover:text-[#E8B45A]"
                        }`}
                      >
                        {item.label}
                      </span>
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-[#F7F1E7]/45 transition duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#E8B45A]" />
                  </button>
                );
              })}
            </nav>

            <div className="mt-auto space-y-4 pt-8">
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="flex items-center gap-2 text-sm font-medium text-[#F7F1E7]/90 transition hover:text-[#E8B45A]"
              >
                <Mail className="h-4 w-4 text-[#E8B45A]" />
                {PERSONAL_INFO.email}
              </a>
              <p className="flex items-center gap-2 text-sm text-[#F7F1E7]/60">
                <MapPin className="h-4 w-4 text-[#E8B45A]" />
                {PERSONAL_INFO.location}
              </p>
              <div className="flex items-center gap-3 pt-1">
                <a
                  href={PERSONAL_INFO.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub Indra Suliwa"
                  className="grid h-10 w-10 place-items-center rounded-full border border-white/15 text-[#F7F1E7] transition hover:border-[#E8B45A] hover:text-[#E8B45A]"
                >
                  <GithubIcon className="h-4 w-4" />
                </a>
                <a
                  href={PERSONAL_INFO.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn Indra Suliwa"
                  className="grid h-10 w-10 place-items-center rounded-full border border-white/15 text-[#F7F1E7] transition hover:border-[#E8B45A] hover:text-[#E8B45A]"
                >
                  <LinkedinIcon className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
