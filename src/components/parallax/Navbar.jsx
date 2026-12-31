import React, { useEffect } from "react";
import { ArrowUpRight, Mail, MapPin, Menu, X } from "lucide-react";
import { MENU_ITEMS, NAV_ITEMS, PERSONAL_INFO } from "../../utils/sectionData";
import { useMagneticRef } from "../../hooks/interactions";
import { GithubIcon, LinkedinIcon } from "../ui/Icons";

export default function Navbar({ activeSection, onNavigate, menuOpen, onToggleMenu }) {
  const magneticCta = useMagneticRef(0.2);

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
            className="flex items-center gap-2.5 rounded-full border border-[#14211A]/10 bg-[#F4F9EC]/90 py-2 pl-2 pr-4 shadow-[0_10px_30px_-14px_rgba(20,33,26,0.35)] backdrop-blur-xl transition duration-300 hover:bg-[#F4F9EC]"
          >
            <span className="grid h-7 w-7 place-items-center rounded-full bg-[#14211A] font-display text-[1.05rem] italic leading-none text-[#F4F9EC]">
              I
            </span>
            <span className="font-display text-[1.3rem] leading-none tracking-tight text-[#14211A]">
              Indra<span className="text-[#457A4C]">.</span>
            </span>
          </button>

          {/* Navigasi utama (desktop) */}
          <nav
            aria-label="Navigasi utama"
            className="hidden items-center gap-0.5 rounded-full border border-[#14211A]/10 bg-[#F4F9EC]/85 p-1.5 shadow-[0_10px_30px_-16px_rgba(20,33,26,0.35)] backdrop-blur-xl lg:flex"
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
                      ? "bg-[#14211A] text-[#F4F9EC] shadow-sm"
                      : "text-[#47533F] hover:bg-[#14211A]/5 hover:text-[#14211A]"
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
              ref={magneticCta}
              type="button"
              onClick={() => onNavigate("kontak")}
              aria-current={activeSection === "kontak" ? "page" : undefined}
              className={`group hidden items-center gap-1.5 rounded-full bg-[#457A4C] px-5 py-2.5 text-xs font-semibold text-[#F4F9EC] shadow-[0_12px_28px_-14px_rgba(69,122,76,0.85)] transition duration-300 hover:bg-[#35663E] sm:inline-flex ${
                activeSection === "kontak"
                  ? "ring-2 ring-[#457A4C]/50 ring-offset-2 ring-offset-transparent"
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
              className="grid h-11 w-11 place-items-center rounded-full border border-[#14211A]/10 bg-[#F4F9EC]/90 text-[#14211A] shadow-[0_10px_30px_-16px_rgba(20,33,26,0.4)] backdrop-blur-xl transition duration-300 hover:bg-[#F4F9EC] lg:hidden"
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
          className="mobile-menu fixed inset-0 z-[45] flex flex-col overflow-y-auto bg-[#0E1D15] px-6 pb-10 pt-28 text-[#EBF3DF] lg:hidden"
          data-lenis-prevent
        >
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse 70% 45% at 85% 0%, rgba(69,122,76,0.28), transparent 65%), radial-gradient(ellipse 65% 45% at 0% 100%, rgba(147,212,134,0.14), transparent 65%)",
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
            <p className="eyebrow text-[#93D486]">Navigasi</p>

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
                          isActive ? "text-[#93D486]" : "text-[#EBF3DF]/40"
                        }`}
                      >
                        {item.number}
                      </span>
                      <span
                        className={`font-display text-[2.15rem] leading-none transition-colors sm:text-[2.6rem] ${
                          isActive ? "text-[#93D486]" : "text-[#EBF3DF] group-hover:text-[#93D486]"
                        }`}
                      >
                        {item.label}
                      </span>
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-[#EBF3DF]/45 transition duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#93D486]" />
                  </button>
                );
              })}
            </nav>

            <div className="mt-auto space-y-4 pt-8">
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="flex items-center gap-2 text-sm font-medium text-[#EBF3DF]/90 transition hover:text-[#93D486]"
              >
                <Mail className="h-4 w-4 text-[#93D486]" />
                {PERSONAL_INFO.email}
              </a>
              <p className="flex items-center gap-2 text-sm text-[#EBF3DF]/60">
                <MapPin className="h-4 w-4 text-[#93D486]" />
                {PERSONAL_INFO.location}
              </p>
              <div className="flex items-center gap-3 pt-1">
                <a
                  href={PERSONAL_INFO.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub Indra Suliwa"
                  className="grid h-10 w-10 place-items-center rounded-full border border-white/15 text-[#EBF3DF] transition hover:border-[#93D486] hover:text-[#93D486]"
                >
                  <GithubIcon className="h-4 w-4" />
                </a>
                <a
                  href={PERSONAL_INFO.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn Indra Suliwa"
                  className="grid h-10 w-10 place-items-center rounded-full border border-white/15 text-[#EBF3DF] transition hover:border-[#93D486] hover:text-[#93D486]"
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
