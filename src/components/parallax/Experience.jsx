import React from "react";
import { ArrowUpRight, BriefcaseBusiness, MapPin } from "lucide-react";
import { EXPERIENCE_DATA, PERSONAL_INFO } from "../../utils/sectionData";
import { useSpotlightArea } from "../../hooks/interactions";
import ContourField from "./Contours";
import SectionMarker from "./SectionMarker";

export default function Experience({ onNavigate }) {
  const spotlightRef = useSpotlightArea();

  return (
    <section
      id="pengalaman"
      aria-labelledby="pengalaman-title"
      className="relative bg-[#C9DCB0] py-20 text-[#14211A] sm:py-32 lg:py-36"
    >
      <SectionMarker number="05" label="Pengalaman" />

      {/* Latar: medan kontur */}
      <ContourField
        parallax="0.16"
        rings={8}
        seed={21}
        className="absolute -left-44 top-10 h-[28rem] w-[28rem] text-[#2E5C3B] opacity-[0.12] sm:h-[38rem] sm:w-[38rem]"
      />

      <div className="section-pad relative z-10 mx-auto w-full max-w-[1280px]">
        <div className="grid grid-cols-12 gap-y-10 lg:gap-x-16">
          {/* Kolom kiri: header lengket */}
          <div className="col-span-12 lg:col-span-5">
            <div data-reveal className="lg:sticky lg:top-28">
              <h2
                id="pengalaman-title"
                className="mt-4 font-display text-[clamp(2.55rem,5.2vw,4.6rem)] leading-[0.95] tracking-[-0.025em] sm:mt-5"
              >
                Tiga babak,
                <br />
                satu cara kerja.
              </h2>
              <p className="mt-5 max-w-md text-[13.5px] leading-6 text-[#4F5C46] sm:mt-6 sm:text-sm sm:leading-7">
                Tiga babak yang mengasah kemampuan saya—dari ruang belajar, membimbing orang lain,
                hingga mengirim produk nyata bersama tim.
              </p>

              <div className="mt-6 inline-flex flex-wrap items-center gap-x-5 gap-y-2 rounded-2xl border border-[#14211A]/10 bg-[#F4F9EC]/80 px-4 py-3.5 backdrop-blur-sm sm:mt-8 sm:px-5 sm:py-4">
                <span className="inline-flex items-center gap-2 text-xs font-semibold text-[#14211A]">
                  <BriefcaseBusiness className="h-3.5 w-3.5 text-[#3F7A49]" />
                  {PERSONAL_INFO.availability}
                </span>
                <span className="inline-flex items-center gap-2 text-xs font-medium text-[#4F5C46]">
                  <MapPin className="h-3.5 w-3.5 text-[#3F7A49]" />
                  {PERSONAL_INFO.location}
                </span>
              </div>

              <button
                type="button"
                onClick={() => onNavigate("kontak")}
                className="group mt-6 inline-flex items-center gap-2 text-xs font-semibold text-[#14211A] transition hover:text-[#3F7A49] sm:mt-7"
              >
                Ajak saya bergabung di tim Anda
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
            </div>
          </div>

          {/* Kolom kanan: daftar pengalaman */}
          <div className="col-span-12 lg:col-span-7">
            <ol ref={spotlightRef} className="relative space-y-4 sm:space-y-6">
              {EXPERIENCE_DATA.map((experience, index) => (
                <li
                  key={experience.id}
                  data-reveal
                  data-reveal-delay={String(index * 0.07)}
                  className="group relative"
                >
                  <article className="spotlight spotlight-ink relative overflow-hidden rounded-[1.6rem] border border-[#14211A]/10 bg-[#F4F9EC] p-5 shadow-[0_30px_65px_-48px_rgba(36,56,36,0.5)] transition duration-500 hover:-translate-y-1 hover:border-[#3F7A49]/30 hover:shadow-[0_38px_70px_-42px_rgba(36,56,36,0.55)] sm:rounded-[1.85rem] sm:p-8">
                    <span
                      className="pointer-events-none absolute right-3 top-1 select-none font-display text-[5rem] italic leading-none text-[#14211A]/[0.05] sm:right-7 sm:text-[7.4rem] sm:text-[#14211A]/[0.055]"
                      aria-hidden="true"
                    >
                      0{index + 1}
                    </span>

                    <div className="relative flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
                      <span className="inline-flex items-center gap-2 rounded-full border border-[#3F7A49]/25 bg-[#3F7A49]/10 px-2.5 py-1 font-mono text-[8.5px] font-medium uppercase tracking-[0.14em] text-[#396C41] sm:px-3 sm:text-[9.5px] sm:tracking-[0.18em]">
                        <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#3F7A49]" />
                        {experience.chapter} · {experience.type}
                      </span>
                      <span className="font-mono text-[9.5px] font-medium uppercase tracking-[0.12em] text-[#566149] sm:text-[10px] sm:tracking-[0.14em]">
                        {experience.period}
                      </span>
                    </div>

                    <h3 className="relative mt-4 font-display text-[clamp(1.8rem,3.4vw,2.85rem)] leading-[0.98] tracking-[-0.02em] transition-colors duration-300 group-hover:text-[#3F7A49] sm:mt-5">
                      {experience.role}
                    </h3>
                    <p className="relative mt-2 text-[12.5px] font-semibold text-[#3D7A63] sm:text-[13px]">
                      {experience.company}
                    </p>
                    <p className="relative mt-3.5 max-w-2xl text-[13px] leading-6 text-[#4D5943] sm:mt-4 sm:text-sm sm:leading-7">
                      {experience.description}
                    </p>

                    <div className="relative mt-5 flex flex-wrap items-center gap-2 border-t border-[#14211A]/10 pt-4 sm:mt-6 sm:pt-5">
                      {experience.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-[#14211A]/10 bg-[#EBF3DE] px-2.5 py-1 font-mono text-[9.5px] font-medium text-[#475340] sm:px-3 sm:text-[10px]"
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
              className="mt-6 flex items-center gap-3 font-mono text-[9px] uppercase tracking-[0.16em] text-[#59654E] sm:mt-7 sm:text-[9.5px] sm:tracking-[0.2em]"
            >
              <span className="h-px w-6 bg-[#14211A]/25" />
              Setiap peran meninggalkan lapisan pelajaran
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
