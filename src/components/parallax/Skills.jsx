import React, { useState } from "react";
import { Plus } from "lucide-react";
import { SKILL_TOTEMS } from "../../utils/sectionData";
import { useSpotlightArea } from "../../hooks/interactions";
import ContourField from "./Contours";
import SectionMarker from "./SectionMarker";

export default function Skills() {
  const spotlightRef = useSpotlightArea();
  const [activeId, setActiveId] = useState(SKILL_TOTEMS[0].id);
  const activeIndex = Math.max(
    0,
    SKILL_TOTEMS.findIndex((skill) => skill.id === activeId)
  );
  const active = SKILL_TOTEMS[activeIndex] || SKILL_TOTEMS[0];

  return (
    <section
      id="keahlian"
      aria-labelledby="keahlian-title"
      className="relative overflow-hidden bg-[#143A2B] py-20 text-[#E9F2DA] sm:py-32 lg:py-36"
    >
      <SectionMarker number="02" label="Keahlian" />

      {/* Latar: medan kontur topografis */}
      <ContourField
        parallax="0.2"
        rings={8}
        seed={9}
        className="absolute -right-36 top-16 h-[26rem] w-[26rem] text-[#93D486] opacity-[0.15] sm:h-[34rem] sm:w-[34rem]"
      />

      <div className="section-pad relative z-10 mx-auto w-full max-w-[1280px]">
        {/* Header */}
        <div data-reveal>
          <div className="mt-5 grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-12">
            <h2
              id="keahlian-title"
              className="font-display text-[clamp(2.55rem,5.8vw,5.2rem)] leading-[0.95] tracking-[-0.025em] lg:col-span-8"
            >
              Perangkat yang saya pakai
              <br className="hidden sm:inline" />
              setiap hari.
            </h2>
            <p className="max-w-md text-[13.5px] leading-6 text-[#CFE3D3]/75 sm:text-sm sm:leading-7 lg:col-span-4 lg:pb-1">
              Lima lapisan kemampuan yang saling melengkapi—dari logika dasar hingga sistem
              yang aman. Pilih salah satu untuk melihat isinya.
            </p>
          </div>
        </div>

        <div ref={spotlightRef} className="mt-10 grid grid-cols-12 gap-y-10 sm:mt-16 lg:gap-x-14">
          {/* Daftar kemampuan (accordion) */}
          <div className="col-span-12 lg:col-span-7" data-reveal data-reveal-delay="0.06">
            <div className="border-t border-[#E9F2DA]/15">
              {SKILL_TOTEMS.map((skill) => {
                const isActive = skill.id === active.id;
                return (
                  <div key={skill.id} className="border-b border-[#E9F2DA]/15">
                    <button
                      type="button"
                      onClick={() => setActiveId(skill.id)}
                      aria-expanded={isActive}
                      aria-controls={`skill-detail-${skill.id}`}
                      className="group flex w-full items-center gap-3 py-4 text-left sm:gap-7 sm:py-6"
                    >
                      <span
                        className={`w-5 shrink-0 font-mono text-[10px] font-medium transition-colors duration-300 ${
                          isActive ? "text-[#93D486]" : "text-[#E9F2DA]/35"
                        }`}
                      >
                        {skill.actNumber}
                      </span>
                      <span
                        className={`flex-1 font-display text-[clamp(1.55rem,3.6vw,3rem)] leading-[0.98] tracking-[-0.015em] transition-all duration-300 ${
                          isActive
                            ? "translate-x-1 text-[#E9F2DA]"
                            : "text-[#E9F2DA]/40 group-hover:translate-x-1 group-hover:text-[#E9F2DA]/80"
                        }`}
                      >
                        {skill.title}
                      </span>
                      <span
                        className={`grid h-8 w-8 shrink-0 place-items-center rounded-full border transition duration-300 sm:h-9 sm:w-9 ${
                          isActive
                            ? "rotate-45 border-[#93D486] bg-[#93D486] text-[#143A2B]"
                            : "border-[#E9F2DA]/20 text-[#E9F2DA]/50 group-hover:border-[#E9F2DA]/60 group-hover:text-[#E9F2DA]"
                        }`}
                      >
                        <Plus className="h-4 w-4" />
                      </span>
                    </button>

                    <div
                      id={`skill-detail-${skill.id}`}
                      aria-hidden={!isActive}
                      className={`grid transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                        isActive ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <div className="pb-4 pl-8 pr-2 sm:pb-6 sm:pl-[3.4rem] sm:pr-6">
                          <p className="max-w-xl text-[13px] leading-6 text-[#CFE3D3]/75 sm:text-sm sm:leading-7">
                            {skill.summary}
                          </p>
                          <div className="mt-3.5 flex flex-wrap gap-2 lg:hidden">
                            {skill.items.map((item) => (
                              <span
                                key={item}
                                className="rounded-full border border-[#E9F2DA]/15 bg-[#E9F2DA]/5 px-3 py-1 font-mono text-[9.5px] text-[#E2EEE3]/85 sm:text-[10px]"
                              >
                                {item}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
            <p className="mt-5 font-mono text-[9px] uppercase tracking-[0.18em] text-[#CFE3D3]/45 sm:text-[9.5px] sm:tracking-[0.2em]">
              <span className="sm:hidden">Ketuk kategori untuk melihat detail keahlian</span>
              <span className="hidden sm:inline">Pilih kategori untuk mengganti panel</span>
            </p>
          </div>

          {/* Panel detail (desktop) */}
          <div className="col-span-12 hidden lg:col-span-5 lg:block">
            <div data-reveal data-reveal-delay="0.14" className="lg:mt-1">
              <div
                key={active.id}
                className="skill-panel spotlight relative flex min-h-[470px] flex-col justify-between overflow-hidden rounded-[2rem] border border-white/15 p-8 shadow-[0_40px_90px_-30px_rgba(0,0,0,0.7)] sm:p-9"
                style={{ backgroundColor: active.color }}
              >
                {/* Dekorasi panel */}
                <div
                  className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full border border-white/15"
                  aria-hidden="true"
                />
                <div
                  className="pointer-events-none absolute -right-10 -top-10 h-44 w-44 rounded-full border border-white/15"
                  aria-hidden="true"
                />
                <div
                  className="pointer-events-none absolute -bottom-20 -left-12 h-56 w-56 rounded-full bg-black/15 blur-2xl"
                  aria-hidden="true"
                />

                <div className="relative flex items-start justify-between gap-4">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-white/80">
                      Lapisan {active.actNumber} / V
                    </p>
                    <p className="mt-1.5 font-mono text-[9.5px] uppercase tracking-[0.18em] text-white/55">
                      {active.title}
                    </p>
                  </div>
                  <span className="font-display text-[5.2rem] italic leading-[0.65] text-white/15 sm:text-[6rem]">
                    {String(activeIndex + 1).padStart(2, "0")}
                  </span>
                </div>

                <div className="relative mt-8">
                  <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3 py-1 font-mono text-[9px] uppercase tracking-[0.18em] text-white/85">
                    Fokus utama
                  </span>
                  <h3 className="mt-4 max-w-[19rem] font-display text-[2.45rem] leading-[0.98] tracking-[-0.02em] text-[#F4F9EC] sm:text-[2.85rem]">
                    {active.tagline}
                  </h3>
                </div>

                <div className="relative mt-8 border-t border-white/20 pt-5">
                  <p className="font-mono text-[9.5px] uppercase tracking-[0.2em] text-white/60">
                    Tools &amp; konsep
                  </p>
                  <ul className="mt-3.5 grid grid-cols-2 gap-x-4 gap-y-2.5">
                    {active.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2 text-[12.5px] font-medium text-[#F4F9EC]/95"
                      >
                        <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-white/70" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
