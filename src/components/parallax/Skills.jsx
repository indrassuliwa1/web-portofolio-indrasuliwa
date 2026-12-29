import React, { useState } from "react";
import { Plus } from "lucide-react";
import { SKILL_TOTEMS } from "../../utils/sectionData";

export default function Skills() {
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
      className="relative overflow-hidden bg-[#132C45] py-20 text-[#F5EDE2] sm:py-32 lg:py-36"
    >
      {/* Latar: glow, grid, dan teks raksasa */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 65% 55% at 82% 12%, rgba(232,180,90,0.17), transparent 62%), radial-gradient(ellipse 55% 50% at 6% 92%, rgba(214,90,58,0.2), transparent 65%)",
        }}
        aria-hidden="true"
      />
      <div className="dark-grid pointer-events-none absolute inset-0 opacity-70" aria-hidden="true" />

      <div
        data-parallax="0.22"
        className="pointer-events-none absolute -right-36 top-20 h-[24rem] w-[24rem] opacity-50 sm:h-[32rem] sm:w-[32rem] sm:opacity-100"
        aria-hidden="true"
      >
        <div className="animate-spin-slower absolute inset-0 rounded-full border border-dashed border-[#F5EDE2]/12" />
        <div className="absolute inset-[14%] rounded-full border border-[#F5EDE2]/10" />
        <div className="absolute inset-[30%] rounded-full bg-[#E8B45A]/10 blur-2xl" />
      </div>
      <div
        data-parallax="0.14"
        className="text-stroke-paper pointer-events-none absolute -bottom-[2vw] left-[-2vw] select-none font-display text-[23vw] italic leading-none"
        aria-hidden="true"
      >
        Toolkit
      </div>

      <div className="section-pad relative z-10 mx-auto w-full max-w-[1280px]">
        {/* Header */}
        <div data-reveal>
          <p className="eyebrow flex items-center gap-3 text-[#E8B45A]">
            <span className="h-px w-8 bg-[#E8B45A]/60" />
            02 — Keahlian &amp; Instrumen
          </p>
          <div className="mt-5 grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-12">
            <h2
              id="keahlian-title"
              className="font-display text-[clamp(2.55rem,5.8vw,5.2rem)] leading-[0.95] tracking-[-0.025em] lg:col-span-8"
            >
              <span className="block sm:inline">Perangkat yang</span>{" "}
              <span className="block sm:inline">saya pakai</span>
              <br className="hidden sm:inline" />
              <span className="block italic text-[#E8B45A] sm:inline">setiap hari.</span>
            </h2>
            <p className="max-w-md text-[13.5px] leading-6 text-[#D6E0EA]/75 sm:text-sm sm:leading-7 lg:col-span-4 lg:pb-1">
              Lima lapisan kemampuan yang saling melengkapi—dari logika dasar hingga sistem
              yang aman. Pilih salah satu untuk melihat isinya.
            </p>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-12 gap-y-10 sm:mt-16 lg:gap-x-14">
          {/* Daftar kemampuan (accordion) */}
          <div className="col-span-12 lg:col-span-7" data-reveal data-reveal-delay="0.06">
            <div className="border-t border-[#F5EDE2]/15">
              {SKILL_TOTEMS.map((skill) => {
                const isActive = skill.id === active.id;
                return (
                  <div key={skill.id} className="border-b border-[#F5EDE2]/15">
                    <button
                      type="button"
                      onClick={() => setActiveId(skill.id)}
                      aria-expanded={isActive}
                      aria-controls={`skill-detail-${skill.id}`}
                      className="group flex w-full items-center gap-3 py-4 text-left sm:gap-7 sm:py-6"
                    >
                      <span
                        className={`w-5 shrink-0 font-mono text-[10px] font-medium transition-colors duration-300 ${
                          isActive ? "text-[#E8B45A]" : "text-[#F5EDE2]/35"
                        }`}
                      >
                        {skill.actNumber}
                      </span>
                      <span
                        className={`flex-1 font-display text-[clamp(1.55rem,3.6vw,3rem)] leading-[0.98] tracking-[-0.015em] transition-all duration-300 ${
                          isActive
                            ? "translate-x-1 text-[#F5EDE2]"
                            : "text-[#F5EDE2]/40 group-hover:translate-x-1 group-hover:text-[#F5EDE2]/80"
                        }`}
                      >
                        {skill.title}
                      </span>
                      <span
                        className={`grid h-8 w-8 shrink-0 place-items-center rounded-full border transition duration-300 sm:h-9 sm:w-9 ${
                          isActive
                            ? "rotate-45 border-[#E8B45A] bg-[#E8B45A] text-[#132C45]"
                            : "border-[#F5EDE2]/20 text-[#F5EDE2]/50 group-hover:border-[#F5EDE2]/60 group-hover:text-[#F5EDE2]"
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
                          <p className="max-w-xl text-[13px] leading-6 text-[#D6E0EA]/75 sm:text-sm sm:leading-7">
                            {skill.summary}
                          </p>
                          <div className="mt-3.5 flex flex-wrap gap-2 lg:hidden">
                            {skill.items.map((item) => (
                              <span
                                key={item}
                                className="rounded-full border border-[#F5EDE2]/15 bg-[#F5EDE2]/5 px-3 py-1 font-mono text-[9.5px] text-[#E9F0F5]/85 sm:text-[10px]"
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
            <p className="mt-5 font-mono text-[9px] uppercase tracking-[0.18em] text-[#D6E0EA]/45 sm:text-[9.5px] sm:tracking-[0.2em]">
              <span className="sm:hidden">Ketuk kategori untuk melihat detail keahlian</span>
              <span className="hidden sm:inline">Pilih kategori untuk mengganti panel</span>
            </p>
          </div>

          {/* Panel detail (desktop) */}
          <div className="col-span-12 hidden lg:col-span-5 lg:block">
            <div data-reveal data-reveal-delay="0.14" className="lg:mt-1">
              <div
                key={active.id}
                className="skill-panel relative flex min-h-[470px] flex-col justify-between overflow-hidden rounded-[2rem] border border-white/15 p-8 shadow-[0_40px_90px_-30px_rgba(0,0,0,0.7)] sm:p-9"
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
                  <h3 className="mt-4 max-w-[19rem] font-display text-[2.45rem] leading-[0.98] tracking-[-0.02em] text-[#FBF7EF] sm:text-[2.85rem]">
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
                        className="flex items-center gap-2 text-[12.5px] font-medium text-[#FBF7EF]/95"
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
