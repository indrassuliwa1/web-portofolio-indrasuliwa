import React from "react";
import { GraduationCap } from "lucide-react";
import { ABOUT_DATA, PERSONAL_INFO } from "../../utils/sectionData";
import CountUp from "../ui/CountUp";
import ContourField from "./Contours";
import SectionMarker from "./SectionMarker";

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
      className="relative overflow-hidden bg-[#DCEFC4] py-20 text-[#14211A] sm:py-32 lg:py-36"
    >
      <SectionMarker number="01" label="Tentang" />

      {/* Dekorasi latar: medan kontur */}
      <ContourField
        parallax="0.16"
        rings={9}
        seed={4}
        className="absolute -left-48 top-[26%] h-[32rem] w-[32rem] text-[#2E5C3B] opacity-[0.12] lg:h-[44rem] lg:w-[44rem]"
      />

      <div className="section-pad relative mx-auto w-full max-w-[1280px]">
        <div className="grid grid-cols-12 gap-y-14 lg:gap-x-16">
          {/* Kolom kiri: narasi */}
          <div className="col-span-12 lg:col-span-7">
            <div data-reveal>
              <h2
                id="tentang-title"
                className="mt-5 font-display text-[clamp(2.9rem,6vw,5.4rem)] leading-[0.96] tracking-[-0.025em]"
              >
                Kode yang rapi,
                <br />
                rasa yang hidup.
              </h2>
            </div>

            <div
              data-reveal
              data-reveal-delay="0.08"
              className="mt-6 space-y-4 text-[14px] leading-7 text-[#475340] sm:mt-8 sm:space-y-5 sm:text-[15.5px] sm:leading-8"
            >
              {ABOUT_DATA.bio.map((paragraph) => (
                <p key={paragraph} className="max-w-[38rem]">
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Fokus keahlian */}
            <div className="mt-8 border-t border-[#14211A]/12 sm:mt-10">
              {ABOUT_DATA.focus.map((item, index) => {
                const [title, detail] = item.split(" — ");
                return (
                  <div
                    key={item}
                    data-reveal
                    data-reveal-delay={String(0.05 * index)}
                    className="group grid grid-cols-1 gap-x-5 gap-y-1.5 border-b border-[#14211A]/12 py-5 sm:grid-cols-[11rem_1fr]"
                  >
                    <h3 className="font-display text-[1.55rem] leading-none tracking-tight transition-colors duration-300 group-hover:text-[#3F7A49] sm:text-[1.6rem]">
                      {title}
                    </h3>
                    <p className="text-[13px] leading-6 text-[#4F5C46] sm:text-sm">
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
                data-parallax="0.22"
                className="pointer-events-none absolute -left-8 top-[38%] hidden h-16 w-16 rounded-full border border-[#14211A]/15 sm:block"
                aria-hidden="true"
              />

              <div data-parallax="-0.05">
                <div
                  data-reveal
                  className="relative overflow-hidden rounded-t-[999px] rounded-b-[2rem] border border-[#14211A]/15 bg-[#14211A] p-2.5 shadow-[0_45px_90px_-35px_rgba(36,56,36,0.55)]"
                >
                  <div className="relative isolate aspect-[4/5] overflow-hidden rounded-t-[999px] rounded-b-[1.5rem] bg-[#12211A]">
                    {/* Foto Indra — duotone hijau biar nyatu sama palet */}
                    <div className="absolute inset-0 z-[1]">
                      <img
                        src="/photo/indra.jpg"
                        alt="Foto Indra Suliwa"
                        loading="eager"
                        className="h-full w-full object-cover object-[50%_18%] contrast-[1.04] grayscale"
                      />
                      {/* Duotone: shadow → hutan gelap, highlight → mint */}
                      <div
                        className="absolute inset-0 bg-[#12211A] mix-blend-lighten"
                        aria-hidden="true"
                      />
                      <div
                        className="absolute inset-0 bg-[#DCEFC4] mix-blend-multiply"
                        aria-hidden="true"
                      />
                      {/* Sedikit warna asli balik di wajah biar tetap hidup */}
                      <div
                        className="absolute inset-0 bg-[#457A4C]/15 mix-blend-overlay"
                        aria-hidden="true"
                      />
                    </div>

                    {/* Bukit kertas menahan bagian bawah foto */}
                    <svg
                      className="absolute inset-x-0 bottom-0 z-[2] h-[42%] w-full"
                      viewBox="0 0 400 280"
                      preserveAspectRatio="none"
                      aria-hidden="true"
                    >
                      <path
                        d="M0 152 C 60 112 112 132 172 96 C 232 62 282 114 332 86 C 362 72 386 88 400 78 L400 280 L0 280 Z"
                        fill="#79A863"
                        opacity="0.55"
                      />
                      <path
                        d="M0 192 C 52 162 102 182 162 156 C 232 126 292 172 342 150 C 372 140 390 150 400 142 L400 280 L0 280 Z"
                        fill="#4E7C44"
                        opacity="0.85"
                      />
                      <path
                        d="M0 232 C 72 206 132 232 202 210 C 272 190 332 222 400 198 L400 280 L0 280 Z"
                        fill="#182619"
                      />
                    </svg>

                    {/* Monogram & caption */}
                    <div className="absolute inset-x-0 bottom-12 z-10 px-6 text-[#F4F9EC] sm:bottom-14 sm:px-7">
                      <span className="block font-display text-[3.2rem] italic leading-[0.78] sm:text-[4rem]">
                        IS
                      </span>
                      <p className="mt-2 font-mono text-[8.5px] uppercase tracking-[0.2em] text-[#F4F9EC]/70 sm:tracking-[0.22em]">
                        {PERSONAL_INFO.shortRole} · Bandung, ID
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Chip skill mengambang */}
              <div
                data-parallax="0.16"
                className="pointer-events-none absolute left-2 top-[23%] z-20 sm:-left-7"
              >
                <div
                  className="animate-float rounded-full border border-[#14211A]/10 bg-[#F4F9EC] px-3.5 py-2 font-mono text-[10px] font-semibold text-[#14211A] shadow-[0_16px_30px_-14px_rgba(30,50,32,0.45)]"
                  style={{ "--tilt": "-6deg" }}
                >
                  React
                </div>
              </div>
              <div
                data-parallax="0.22"
                className="pointer-events-none absolute right-2 top-[46%] z-20 sm:-right-4"
              >
                <div
                  className="animate-float rounded-full border border-[#14211A]/10 bg-[#14211A] px-3.5 py-2 font-mono text-[10px] font-semibold text-[#F4F9EC] shadow-[0_16px_30px_-14px_rgba(30,50,32,0.5)]"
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
                  className="rounded-2xl border border-[#14211A]/10 bg-[#F4F9EC]/95 p-4 shadow-[0_26px_55px_-24px_rgba(36,56,36,0.45)] backdrop-blur-md sm:p-5"
                >
                  <div className="flex items-start gap-3.5">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[#14211A] text-[#EBF3DF]">
                      <GraduationCap className="h-5 w-5" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1">
                        <span className="font-mono text-[9px] font-medium uppercase tracking-[0.2em] text-[#71805D]">
                          Latar Akademik
                        </span>
                        <span className="rounded-full bg-[#93D486]/25 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#3D6C45]">
                          IPK {ABOUT_DATA.education.gpa}
                        </span>
                      </div>
                      <p className="mt-1.5 font-display text-[1.6rem] leading-none tracking-tight">
                        {ABOUT_DATA.education.degree}
                      </p>
                      <p className="mt-1.5 text-xs font-medium text-[#4F5C46]">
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
        <div className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-[1.5rem] border border-[#14211A]/12 bg-[#14211A]/10 sm:mt-20 sm:rounded-[1.75rem] lg:grid-cols-4">
          {STATS.map((stat, index) => (
            <div
              key={stat.label}
              data-reveal
              data-reveal-delay={String(index * 0.06)}
              className="bg-[#F0F7E4] px-4 py-5 sm:px-8 sm:py-9"
            >
              <div className="font-display text-[2.6rem] leading-none tracking-tight text-[#14211A] sm:text-[3.8rem]">
                <CountUp value={stat.value} />
              </div>
              <p className="mt-2 font-mono text-[9px] font-medium uppercase tracking-[0.16em] text-[#5F6C53] sm:mt-2.5 sm:text-[10px] sm:tracking-[0.2em]">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
