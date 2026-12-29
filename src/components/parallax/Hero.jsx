import React from "react";
import { ArrowDown, ArrowUpRight, MapPin, Sparkles } from "lucide-react";
import { PERSONAL_INFO } from "../../utils/sectionData";
import { OrbitDisc } from "./Decor";

function PaperCloud({ className = "" }) {
  return (
    <div className={`pointer-events-none absolute text-[#FCF8F1] ${className}`} aria-hidden="true">
      <div className="relative h-full w-full">
        <span className="absolute bottom-0 left-0 h-[58%] w-full rounded-full bg-current" />
        <span className="absolute bottom-[20%] left-[12%] h-[84%] w-[42%] rounded-full bg-current" />
        <span className="absolute bottom-[16%] right-[13%] h-[64%] w-[37%] rounded-full bg-current" />
      </div>
    </div>
  );
}

export default function Hero({ onNavigate }) {
  return (
    <section
      id="beranda"
      data-parallax-hero
      aria-label="Pembuka — Indra Suliwa, Full Stack Developer"
      className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-[#F4ECDF] text-[#17130F]"
    >
      {/* Langit pagi: gradien hangat + grid tipis */}
      <div
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(ellipse 80% 62% at 80% 8%, #F9D4A0 0%, rgba(249,212,160,0) 58%), linear-gradient(180deg, #F8F2E8 0%, #F4E9D8 42%, #F1D6B6 76%, #E5AE88 100%)",
        }}
        aria-hidden="true"
      />
      <div className="hero-grid pointer-events-none absolute inset-0 -z-10" aria-hidden="true" />

      {/* Matahari + cincin orbit (lapisan parallax paling belakang) */}
      <div
        data-parallax="0.26"
        className="pointer-events-none absolute right-[-22%] top-[11%] z-0 w-[68vw] max-w-[300px] opacity-90 sm:right-[-8%] sm:top-[3%] sm:w-[60vw] sm:max-w-[680px] sm:opacity-100 lg:right-[2%] lg:top-[4%] lg:w-[47vw]"
      >
        <OrbitDisc tone="sun" className="w-full" />
      </div>

      {/* Awan kertas */}
      <div data-parallax="0.14" className="absolute left-[-4%] top-[19%] z-0 h-9 w-36 opacity-80 sm:h-12 sm:w-52">
        <PaperCloud className="animate-drift h-full w-full" />
      </div>
      <div
        data-parallax="0.2"
        className="absolute right-[31%] top-[27%] z-0 hidden h-8 w-32 opacity-65 sm:block lg:w-40"
      >
        <PaperCloud className="animate-drift-reverse h-full w-full" />
      </div>
      <div
        data-parallax="0.1"
        className="absolute left-[37%] top-[12%] z-0 hidden h-7 w-28 opacity-55 lg:block"
      >
        <PaperCloud className="animate-drift h-full w-full" />
      </div>

      {/* Burung kecil */}
      <svg
        data-parallax="0.06"
        viewBox="0 0 120 40"
        className="pointer-events-none absolute left-[41%] top-[19%] z-0 hidden w-24 text-[#3A261B]/55 md:block"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        aria-hidden="true"
      >
        <path d="M4 22c5-6 9-6 14 0 4-6 8-6 13 0" />
        <path d="M42 12c4-5 7-5 11 0 3-5 6-5 10 0" />
        <path d="M82 27c3-4 6-4 9 0 3-4 5-4 8 0" />
      </svg>

      {/* Gunung kertas berlapis */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-[48vh] min-h-[290px]" aria-hidden="true">
        <div
          data-parallax="0.12"
          data-parallax-range="0.9"
          className="absolute inset-x-[-4%] bottom-[-180px] h-[calc(42vh+180px)] min-h-[360px]"
        >
          <svg className="h-full w-full" viewBox="0 0 1440 400" preserveAspectRatio="none">
            <path
              d="M0 92 C 140 60 250 76 380 54 C 520 30 640 88 780 64 C 920 40 1040 84 1170 60 C 1290 40 1370 66 1440 52 L1440 400 L0 400 Z"
              fill="#EDB98D"
            />
          </svg>
        </div>
        <div
          data-parallax="0.06"
          data-parallax-range="0.9"
          className="absolute inset-x-[-4%] bottom-[-180px] h-[calc(34vh+180px)] min-h-[300px]"
        >
          <svg className="h-full w-full" viewBox="0 0 1440 400" preserveAspectRatio="none">
            <path
              d="M0 116 C 150 88 270 98 420 120 C 560 140 670 84 810 92 C 960 100 1060 136 1190 114 C 1300 96 1380 108 1440 94 L1440 400 L0 400 Z"
              fill="#CF7757"
            />
          </svg>
        </div>
        <div
          data-parallax="-0.05"
          data-parallax-range="0.9"
          className="absolute inset-x-[-4%] bottom-[-180px] h-[calc(25vh+180px)] min-h-[240px]"
        >
          <svg className="h-full w-full" viewBox="0 0 1440 400" preserveAspectRatio="none">
            <path
              d="M0 120 C 170 100 300 126 450 112 C 610 96 740 124 900 118 C 1050 112 1170 92 1300 104 C 1360 110 1410 116 1440 110 L1440 400 L0 400 Z"
              fill="#1D1511"
            />
          </svg>
        </div>
        {/* Semak / pepohonan kecil di foreground */}
        <div data-parallax="-0.09" className="absolute inset-x-0 bottom-0 h-16">
          <svg className="h-full w-full" viewBox="0 0 1440 90" preserveAspectRatio="none">
            <path
              d="M0 90 L0 62 C 40 54 70 44 95 60 C 110 34 135 28 152 54 C 170 44 190 52 205 65 C 260 68 320 78 380 70 C 450 78 520 60 600 66 C 680 72 740 82 820 74 C 900 66 950 48 1000 58 C 1040 36 1070 44 1090 62 C 1120 52 1150 58 1170 70 C 1240 72 1320 62 1440 72 L1440 90 Z"
              fill="#130E0B"
            />
          </svg>
        </div>
      </div>

      {/* Konten utama */}
      <div className="section-pad relative z-10 mx-auto flex w-full max-w-[1320px] flex-1 flex-col pb-24 pt-24 sm:pb-32 sm:pt-28 lg:pb-28 lg:pt-28">
        <div
          data-hero-fade
          className="flex items-center justify-between gap-4 font-mono text-[9.5px] uppercase tracking-[0.22em] text-[#4A3D32]/80 sm:text-[10px]"
        >
          <span>Portofolio — Vol. 03</span>
          <span className="hidden sm:inline">Bandung, Indonesia · 6.9175° S, 107.6191° E</span>
          <span className="sm:hidden">Bandung, ID</span>
        </div>

        <div className="grid flex-1 grid-cols-12 items-center gap-x-6 gap-y-10 pt-6 sm:pt-10 lg:pt-4">
          {/* Kolom kiri: judul raksasa */}
          <div className="col-span-12 lg:col-span-8">
            <div
              data-hero-fade
              className="inline-flex items-center gap-2.5 rounded-full border border-[#17130F]/15 bg-[#FBF7EF]/70 px-3.5 py-1.5 backdrop-blur-sm"
            >
              <span className="relative flex h-2 w-2">
                <span
                  className="absolute inline-flex h-full w-full rounded-full bg-[#4E7B4E]"
                  style={{ animation: "pulseDot 2.2s ease-out infinite" }}
                />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#4E7B4E]" />
              </span>
              <span className="font-mono text-[9.5px] font-medium uppercase tracking-[0.18em] text-[#2F2A23] sm:text-[10px]">
                Tersedia untuk peluang &amp; kolaborasi
              </span>
            </div>

            <div data-parallax="0.09" className="relative mt-5 sm:mt-6">
              <h1
                aria-label={PERSONAL_INFO.name}
                className="font-display leading-[0.8] tracking-[-0.035em] text-[#17130F]"
              >
                <span className="block overflow-hidden pb-[0.06em]">
                  <span
                    data-hero-line
                    className="block text-[clamp(5.1rem,16.5vw,13.4rem)]"
                  >
                    Indra
                  </span>
                </span>
                <span className="block overflow-hidden pb-[0.08em] pl-[0.02em] sm:pl-[0.22em]">
                  <span
                    data-hero-line
                    className="block text-[clamp(5.1rem,16.5vw,13.4rem)] italic text-[#C9502F]"
                  >
                    Suliwa
                  </span>
                </span>
              </h1>
            </div>

            <div data-hero-fade className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3 sm:mt-8">
              <span className="inline-flex items-center gap-2 rounded-full bg-[#17130F] px-4 py-2 font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-[#FBF7EF]">
                {PERSONAL_INFO.role}
              </span>
              <span className="font-display text-[1.35rem] italic tracking-tight text-[#46382D] sm:text-[1.75rem]">
                membangun web, lapisan demi lapisan.
              </span>
            </div>

            <p
              data-hero-fade
              className="mt-4 max-w-[34rem] text-[13.5px] leading-6 text-[#463A31] sm:mt-5 sm:text-[15px] sm:leading-7"
            >
              Saya merancang dan membangun aplikasi web yang andal, mudah dipelihara, dan
              berorientasi pada manusia—memadukan ketelitian rekayasa dengan rasa artistik.
            </p>

            <div data-hero-fade className="mt-6 flex flex-wrap items-center gap-3 sm:mt-8">
              <button
                type="button"
                onClick={() => onNavigate("karya")}
                className="group inline-flex items-center gap-2.5 rounded-full bg-[#17130F] px-6 py-3.5 text-xs font-semibold text-[#FBF7EF] shadow-[0_18px_35px_-18px_rgba(23,19,15,0.8)] transition duration-300 hover:bg-[#C9502F]"
              >
                Jelajahi Karya
                <ArrowDown className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-y-0.5" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate("tentang")}
                className="group inline-flex items-center gap-2 rounded-full border border-[#17130F]/20 bg-[#FBF7EF]/50 px-5 py-3.5 text-xs font-semibold text-[#17130F] backdrop-blur-sm transition duration-300 hover:border-[#17130F]/60 hover:bg-[#FBF7EF]"
              >
                Kenali Saya
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
            </div>
          </div>

          {/* Kolom kanan: kartu kode mengambang (desktop) */}
          <div className="hidden lg:col-span-4 lg:block">
            <div
              data-parallax="-0.14"
              className="relative mx-auto mt-2 w-full max-w-[350px] pb-8 pl-2 pr-2 sm:max-w-[380px] lg:mr-0 lg:mt-16"
            >
              <div data-hero-card className="relative">
                <div
                  className="rotate-[1.5deg] rounded-[1.6rem] border border-[#17130F]/10 bg-[#17130F] p-1.5 shadow-[0_38px_80px_-24px_rgba(62,30,12,0.55)] transition-transform duration-500 hover:rotate-0"
                >
                  <div className="overflow-hidden rounded-[1.25rem] bg-[#1C1714]">
                    <div className="flex items-center justify-between border-b border-white/[0.07] px-4 py-3">
                      <div className="flex items-center gap-1.5">
                        <span className="h-2 w-2 rounded-full bg-[#D65A3A]" />
                        <span className="h-2 w-2 rounded-full bg-[#E8B45A]" />
                        <span className="h-2 w-2 rounded-full bg-[#6F8A5E]" />
                      </div>
                      <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-[#F5EFE6]/40">
                        indra.config.js
                      </span>
                    </div>
                    <pre className="overflow-hidden px-4 py-4 font-mono text-[10.5px] leading-[1.85] text-[#EFE6D8] sm:px-5 sm:py-5 sm:text-[11px]">
                      <span className="text-[#E8B45A]">const</span> indra = {"{"}
                      {"\n"}
                      {"  "}role: <span className="text-[#B7D3A4]">"Full Stack Developer"</span>,{"\n"}
                      {"  "}base: <span className="text-[#B7D3A4]">"Bandung, Indonesia"</span>,{"\n"}
                      {"  "}stack: [<span className="text-[#B7D3A4]">"React"</span>,{" "}
                      <span className="text-[#B7D3A4]">"Laravel"</span>,{"\n"}
                      {"          "}
                      <span className="text-[#B7D3A4]">"Python"</span>],{"\n"}
                      {"  "}focus: <span className="text-[#B7D3A4]">"human-centered web"</span>,{"\n"}
                      {"  "}openToWork: <span className="text-[#E58B64]">true</span>,{"\n"}
                      {"}"};
                    </pre>
                    <div className="flex items-center justify-between border-t border-white/[0.07] px-4 py-3">
                      <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-[#EFE6D8]/45">
                        scroll(depth)
                      </span>
                      <span className="flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.16em] text-[#A7D46F]">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#A7D46F]" />
                        ready
                      </span>
                    </div>
                  </div>
                </div>

                {/* Badge kecil mengambang */}
                <div className="pointer-events-none absolute -left-3 -top-5 sm:-left-7">
                  <div
                    className="animate-float inline-flex items-center gap-1.5 rounded-full border border-[#17130F]/10 bg-[#FBF7EF] px-3.5 py-2 font-mono text-[9.5px] font-medium uppercase tracking-[0.14em] text-[#17130F] shadow-[0_16px_30px_-14px_rgba(50,25,10,0.45)]"
                    style={{ "--tilt": "-5deg" }}
                  >
                    <Sparkles className="h-3 w-3 text-[#C9502F]" />
                    Clean Code
                  </div>
                </div>
                <div className="pointer-events-none absolute -bottom-1 right-0 sm:-right-3">
                  <div
                    className="animate-float inline-flex items-center gap-1.5 rounded-full border border-[#17130F]/10 bg-[#17130F] px-3.5 py-2 font-mono text-[9.5px] font-medium uppercase tracking-[0.14em] text-[#FBF7EF] shadow-[0_16px_30px_-14px_rgba(50,25,10,0.5)]"
                    style={{ "--tilt": "4deg", animationDelay: "-2.4s" }}
                  >
                    <MapPin className="h-3 w-3 text-[#E8B45A]" />
                    Bandung, ID
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Petunjuk scroll di atas bukit gelap */}
      <div className="pointer-events-none absolute inset-x-0 bottom-4 z-20 flex flex-col items-center gap-2 text-[#F7F1E7]/85 sm:bottom-5">
        <span className="font-mono text-[8.5px] font-medium uppercase tracking-[0.24em] sm:text-[9px] sm:tracking-[0.28em]">
          Scroll untuk menelusuri lapisan
        </span>
        <span className="block h-7 w-px overflow-hidden bg-white/20">
          <span className="scroll-line block h-full w-full bg-[#F7F1E7]" />
        </span>
      </div>
    </section>
  );
}
