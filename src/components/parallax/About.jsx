import React from "react";
import { GraduationCap } from "lucide-react";
import { ABOUT_DATA, PERSONAL_INFO } from "../../utils/sectionData";

const STATS = [
  { value: "3.83", label: "IPK / 4.00" },
  { value: "18", label: "Sertifikat" },
  { value: "04", label: "Proyek Pilihan" },
  { value: "03", label: "Pengalaman" },
];

export default function About() {
  return (
    <section
      id="tentang"
      aria-labelledby="tentang-title"
      className="relative overflow-hidden bg-[#F3EDE2] py-24 text-[#17130F] sm:py-32 lg:py-36"
    >
      {/* Dekorasi latar */}
      <div
        data-parallax="0.18"
        aria-hidden="true"
        className="text-stroke-ink pointer-events-none absolute -right-[4vw] top-16 select-none font-display text-[25vw] italic leading-none sm:top-20"
      >
        About
      </div>
      <div
        className="pointer-events-none absolute -left-24 top-[28%] h-80 w-80 rounded-full bg-[#E8B45A]/20 blur-3xl"
        aria-hidden="true"
      />

      <div className="section-pad relative mx-auto w-full max-w-[1280px]">
        <div className="grid grid-cols-12 gap-y-14 lg:gap-x-16">
          {/* Kolom kiri: narasi */}
          <div className="col-span-12 lg:col-span-7">
            <div data-reveal>
              <p className="eyebrow flex items-center gap-3 text-[#B5472B]">
                <span className="h-px w-8 bg-[#C9502F]/60" />
                01 — Tentang Saya
              </p>
              <h2
                id="tentang-title"
                className="mt-5 font-display text-[clamp(2.9rem,6vw,5.4rem)] leading-[0.96] tracking-[-0.025em]"
              >
                Kode yang rapi,
                <br />
                <span className="italic text-[#C9502F]">rasa yang hidup.</span>
              </h2>
            </div>

            <div
              data-reveal
              data-reveal-delay="0.08"
              className="mt-8 space-y-4 text-[14.5px] leading-8 text-[#4D4238] sm:space-y-5 sm:text-[15.5px]"
            >
              {ABOUT_DATA.bio.map((paragraph) => (
                <p key={paragraph} className="max-w-[38rem]">
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Fokus keahlian */}
            <div className="mt-10 border-t border-[#17130F]/12">
              {ABOUT_DATA.focus.map((item, index) => {
                const [title, detail] = item.split(" — ");
                return (
                  <div
                    key={item}
                    data-reveal
                    data-reveal-delay={String(0.05 * index)}
                    className="group grid grid-cols-[2rem_1fr] gap-x-3 gap-y-1.5 border-b border-[#17130F]/12 py-5 sm:grid-cols-[3rem_11rem_1fr] sm:gap-x-5"
                  >
                    <span className="pt-1 font-mono text-[10px] font-medium tracking-[0.1em] text-[#C9502F]">
                      0{index + 1}
                    </span>
                    <h3 className="font-display text-[1.55rem] leading-none tracking-tight transition-colors duration-300 group-hover:text-[#C9502F] sm:text-[1.6rem]">
                      {title}
                    </h3>
                    <p className="col-start-2 text-[13px] leading-6 text-[#5B4E43] sm:col-start-3 sm:text-sm">
                      {detail}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Kolom kanan: jendela lengkung berlapis */}
          <div className="col-span-12 lg:col-span-5">
            <div className="relative mx-auto w-full max-w-[410px] pb-16 lg:ml-auto lg:mr-0 lg:pt-6">
              {/* Bentuk dekoratif di belakang */}
              <div
                data-parallax="0.14"
                className="pointer-events-none absolute -right-8 -top-2 h-40 w-40 rounded-full bg-[#E8B45A]/45 sm:-right-12 sm:h-48 sm:w-48"
                aria-hidden="true"
              />
              <div
                data-parallax="0.22"
                className="pointer-events-none absolute -left-8 top-[38%] hidden h-16 w-16 rounded-full border border-[#17130F]/15 sm:block"
                aria-hidden="true"
              />

              <div data-parallax="-0.05">
                <div
                  data-reveal
                  className="relative overflow-hidden rounded-t-[999px] rounded-b-[2rem] border border-[#17130F]/15 bg-[#17130F] p-2.5 shadow-[0_45px_90px_-35px_rgba(56,32,17,0.55)]"
                >
                  <div className="relative aspect-[4/5] overflow-hidden rounded-t-[999px] rounded-b-[1.5rem] bg-[linear-gradient(180deg,#F8D8AE_0%,#F1B37F_46%,#D87854_100%)]">
                    {/* Langit di dalam lengkungan */}
                    <div data-parallax="0.08" className="absolute inset-0" aria-hidden="true">
                      <div className="absolute right-[12%] top-[14%] h-24 w-24 rounded-full bg-[radial-gradient(circle_at_35%_30%,#FFE8B8_0%,#F6BE66_40%,#E77443_100%)] shadow-[0_0_55px_rgba(246,190,102,0.7)] sm:h-28 sm:w-28" />
                      <div className="animate-spin-slower absolute right-[5%] top-[9%] h-36 w-36 rounded-full border border-dashed border-[#C9502F]/25 sm:h-40 sm:w-40" />
                      <div className="absolute left-[18%] top-[27%] h-6 w-20 rounded-full bg-[#FCF8F1]/70" />
                      <div className="absolute left-[45%] top-[19%] h-4 w-14 rounded-full bg-[#FCF8F1]/55" />
                    </div>

                    {/* Bukit kertas di dalam lengkungan */}
                    <svg
                      className="absolute inset-x-0 bottom-0 z-[2] h-[58%] w-full"
                      viewBox="0 0 400 280"
                      preserveAspectRatio="none"
                      aria-hidden="true"
                    >
                      <path
                        d="M0 152 C 60 112 112 132 172 96 C 232 62 282 114 332 86 C 362 72 386 88 400 78 L400 280 L0 280 Z"
                        fill="#B9573D"
                        opacity="0.82"
                      />
                      <path
                        d="M0 192 C 52 162 102 182 162 156 C 232 126 292 172 342 150 C 372 140 390 150 400 142 L400 280 L0 280 Z"
                        fill="#76382F"
                      />
                      <path
                        d="M0 232 C 72 206 132 232 202 210 C 272 190 332 222 400 198 L400 280 L0 280 Z"
                        fill="#1B1411"
                      />
                    </svg>

                    {/* Monogram & caption */}
                    <div className="absolute inset-x-0 bottom-5 z-10 flex items-end justify-between gap-3 px-6 text-[#FBF7EF] sm:px-7">
                      <div>
                        <span className="block font-display text-[3.6rem] italic leading-[0.78] sm:text-[4rem]">
                          IS
                        </span>
                        <p className="mt-2 font-mono text-[8.5px] uppercase tracking-[0.22em] text-[#FBF7EF]/70">
                          {PERSONAL_INFO.shortRole} · Bandung, ID
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Chip skill mengambang */}
              <div
                data-parallax="0.16"
                className="pointer-events-none absolute -left-2 top-[23%] z-20 sm:-left-7"
              >
                <div
                  className="animate-float rounded-full border border-[#17130F]/10 bg-[#FBF7EF] px-3.5 py-2 font-mono text-[10px] font-semibold text-[#17130F] shadow-[0_16px_30px_-14px_rgba(50,25,10,0.45)]"
                  style={{ "--tilt": "-6deg" }}
                >
                  React
                </div>
              </div>
              <div
                data-parallax="0.22"
                className="pointer-events-none absolute -right-1 top-[46%] z-20 sm:-right-4"
              >
                <div
                  className="animate-float rounded-full border border-[#17130F]/10 bg-[#17130F] px-3.5 py-2 font-mono text-[10px] font-semibold text-[#FBF7EF] shadow-[0_16px_30px_-14px_rgba(50,25,10,0.5)]"
                  style={{ "--tilt": "5deg", animationDelay: "-2.6s" }}
                >
                  Laravel
                </div>
              </div>

              {/* Kartu pendidikan mengambang di depan */}
              <div
                data-parallax="-0.08"
                className="absolute -bottom-1 left-2 right-2 z-30 sm:left-0 sm:right-auto sm:w-[90%]"
              >
                <div
                  data-reveal
                  data-reveal-delay="0.12"
                  className="rounded-2xl border border-[#17130F]/10 bg-[#FBF7EF]/95 p-4 shadow-[0_26px_55px_-24px_rgba(56,32,17,0.45)] backdrop-blur-md sm:p-5"
                >
                  <div className="flex items-start gap-3.5">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[#17130F] text-[#F7F1E7]">
                      <GraduationCap className="h-5 w-5" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1">
                        <span className="font-mono text-[9px] font-medium uppercase tracking-[0.2em] text-[#8A6A4F]">
                          Latar Akademik
                        </span>
                        <span className="rounded-full bg-[#E8B45A]/25 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#78421B]">
                          IPK {ABOUT_DATA.education.gpa}
                        </span>
                      </div>
                      <p className="mt-1.5 font-display text-[1.6rem] leading-none tracking-tight">
                        {ABOUT_DATA.education.degree}
                      </p>
                      <p className="mt-1.5 text-xs font-medium text-[#5B4E43]">
                        {ABOUT_DATA.education.campus} · {ABOUT_DATA.education.location}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Statistik ringkas */}
        <div className="mt-16 grid grid-cols-2 gap-px overflow-hidden rounded-[1.75rem] border border-[#17130F]/12 bg-[#17130F]/10 sm:mt-20 lg:grid-cols-4">
          {STATS.map((stat, index) => (
            <div
              key={stat.label}
              data-reveal
              data-reveal-delay={String(index * 0.06)}
              className="bg-[#F8F3EA] px-5 py-7 sm:px-8 sm:py-9"
            >
              <div className="font-display text-[3.2rem] leading-none tracking-tight text-[#17130F] sm:text-[3.8rem]">
                {stat.value}
              </div>
              <p className="mt-2.5 font-mono text-[9.5px] font-medium uppercase tracking-[0.2em] text-[#6B5D4E] sm:text-[10px]">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
