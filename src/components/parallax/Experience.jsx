import React from "react";
import { ArrowUpRight, BriefcaseBusiness, MapPin } from "lucide-react";
import { EXPERIENCE_DATA, PERSONAL_INFO } from "../../utils/sectionData";

export default function Experience({ onNavigate }) {
  return (
    <section
      id="pengalaman"
      aria-labelledby="pengalaman-title"
      className="relative bg-[#F5EEE3] py-24 text-[#17130F] sm:py-32 lg:py-36"
    >
      {/* Lingkaran hangat berlapis sebagai latar parallax */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div
          data-parallax="0.2"
          className="absolute -left-36 top-16 h-[24rem] w-[24rem] rounded-full sm:h-[30rem] sm:w-[30rem]"
        >
          <div className="animate-spin-slower absolute inset-0 rounded-full border border-dashed border-[#C9502F]/25" />
          <div className="absolute inset-[18%] rounded-full border border-[#C9502F]/15" />
          <div className="absolute inset-[36%] rounded-full bg-[#E8B45A]/25 blur-2xl" />
        </div>
        <div
          data-parallax="0.14"
          className="text-stroke-ink absolute bottom-10 right-[-2vw] select-none font-display text-[21vw] italic leading-none"
        >
          Path
        </div>
      </div>

      <div className="section-pad relative z-10 mx-auto w-full max-w-[1280px]">
        <div className="grid grid-cols-12 gap-y-12 lg:gap-x-16">
          {/* Kolom kiri: header lengket */}
          <div className="col-span-12 lg:col-span-5">
            <div data-reveal className="lg:sticky lg:top-28">
              <p className="eyebrow flex items-center gap-3 text-[#B5472B]">
                <span className="h-px w-8 bg-[#C9502F]/60" />
                04 — Pengalaman
              </p>
              <h2
                id="pengalaman-title"
                className="mt-5 font-display text-[clamp(2.8rem,5.2vw,4.6rem)] leading-[0.95] tracking-[-0.025em]"
              >
                Jejak langkah yang
                <br />
                <span className="italic text-[#C9502F]">membentuk cara kerja.</span>
              </h2>
              <p className="mt-6 max-w-md text-sm leading-7 text-[#5B4E43]">
                Tiga babak yang mengasah kemampuan saya—dari ruang belajar, membimbing orang lain,
                hingga mengirim produk nyata bersama tim.
              </p>

              <div className="mt-8 inline-flex flex-wrap items-center gap-x-5 gap-y-2 rounded-2xl border border-[#17130F]/10 bg-[#FBF7EF]/80 px-5 py-4 backdrop-blur-sm">
                <span className="inline-flex items-center gap-2 text-xs font-semibold text-[#17130F]">
                  <BriefcaseBusiness className="h-3.5 w-3.5 text-[#C9502F]" />
                  {PERSONAL_INFO.availability}
                </span>
                <span className="inline-flex items-center gap-2 text-xs font-medium text-[#5B4E43]">
                  <MapPin className="h-3.5 w-3.5 text-[#C9502F]" />
                  {PERSONAL_INFO.location}
                </span>
              </div>

              <button
                type="button"
                onClick={() => onNavigate("kontak")}
                className="group mt-7 inline-flex items-center gap-2 text-xs font-semibold text-[#17130F] transition hover:text-[#C9502F]"
              >
                Ajak saya bergabung di tim Anda
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
            </div>
          </div>

          {/* Kolom kanan: daftar pengalaman */}
          <div className="col-span-12 lg:col-span-7">
            <ol className="relative space-y-5 sm:space-y-6">
              {EXPERIENCE_DATA.map((experience, index) => (
                <li
                  key={experience.id}
                  data-reveal
                  data-reveal-delay={String(index * 0.07)}
                  className="group relative"
                >
                  <article className="relative overflow-hidden rounded-[1.85rem] border border-[#17130F]/10 bg-[#FBF7EF] p-6 shadow-[0_30px_65px_-48px_rgba(56,32,17,0.5)] transition duration-500 hover:-translate-y-1 hover:border-[#C9502F]/30 hover:shadow-[0_38px_70px_-42px_rgba(56,32,17,0.55)] sm:p-8">
                    <span
                      className="pointer-events-none absolute right-4 top-1 select-none font-display text-[6.2rem] italic leading-none text-[#17130F]/[0.055] sm:right-7 sm:text-[7.4rem]"
                      aria-hidden="true"
                    >
                      0{index + 1}
                    </span>

                    <div className="relative flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
                      <span className="inline-flex items-center gap-2 rounded-full border border-[#C9502F]/25 bg-[#C9502F]/10 px-3 py-1 font-mono text-[9.5px] font-medium uppercase tracking-[0.18em] text-[#A33E24]">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#C9502F]" />
                        {experience.chapter} · {experience.type}
                      </span>
                      <span className="font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-[#6F6152]">
                        {experience.period}
                      </span>
                    </div>

                    <h3 className="relative mt-5 font-display text-[clamp(2rem,3.4vw,2.85rem)] leading-[0.98] tracking-[-0.02em] transition-colors duration-300 group-hover:text-[#C9502F]">
                      {experience.role}
                    </h3>
                    <p className="relative mt-2 text-[13px] font-semibold text-[#2F5C74]">
                      {experience.company}
                    </p>
                    <p className="relative mt-4 max-w-2xl text-sm leading-7 text-[#55493E]">
                      {experience.description}
                    </p>

                    <div className="relative mt-6 flex flex-wrap items-center gap-2 border-t border-[#17130F]/10 pt-5">
                      {experience.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-[#17130F]/10 bg-[#F2EBDE] px-3 py-1 font-mono text-[10px] font-medium text-[#4D4238]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </article>
                </li>
              ))}
            </ol>

            <p
              data-reveal
              className="mt-7 flex items-center gap-3 font-mono text-[9.5px] uppercase tracking-[0.2em] text-[#7A6B5B]"
            >
              <span className="h-px w-6 bg-[#17130F]/25" />
              Setiap peran meninggalkan lapisan pelajaran
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
