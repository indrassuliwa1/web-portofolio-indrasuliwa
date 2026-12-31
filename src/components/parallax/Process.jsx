import React from "react";
import { PROCESS_STEPS } from "../../utils/sectionData";
import ContourField from "./Contours";
import SectionMarker from "./SectionMarker";

export default function Process() {
  return (
    <section
      id="alur"
      aria-labelledby="alur-title"
      className="relative overflow-hidden bg-[#12211A] py-20 text-[#EBF3DF] sm:py-32 lg:py-36"
    >
      <SectionMarker number="04" label="Alur" />

      {/* Latar: medan kontur */}
      <ContourField
        parallax="0.18"
        rings={8}
        seed={41}
        className="absolute -right-36 top-10 h-[28rem] w-[28rem] text-[#93D486] opacity-[0.12] sm:h-[38rem] sm:w-[38rem]"
      />

      <div className="section-pad relative z-10 mx-auto w-full max-w-[1280px]">
        <div data-reveal className="max-w-3xl">
          <h2
            id="alur-title"
            className="font-display text-[clamp(2.55rem,5.8vw,5.2rem)] leading-[0.95] tracking-[-0.025em]"
          >
            Cara saya berangkat.
          </h2>
          <p className="mt-4 max-w-xl text-[13.5px] leading-6 text-[#CFE3D3]/75 sm:mt-5 sm:text-sm sm:leading-7">
            Empat titik ukur—sebelum, saat, dan sesudah kode ditulis. Urutannya sengaja
            sederhana: peta dulu, baru garis.
          </p>
        </div>

        {/* Rute expedition: garis horizontal dengan waypoint bertahap */}
        <div className="relative mt-12 sm:mt-16">
          <div
            className="absolute left-[13px] top-0 h-full w-px bg-[#93D486]/25 lg:left-0 lg:top-[13px] lg:h-px lg:w-full"
            aria-hidden="true"
          />
          <ol className="relative grid gap-10 sm:gap-12 lg:grid-cols-4 lg:gap-6">
            {PROCESS_STEPS.map((step, index) => (
              <li
                key={step.number}
                data-reveal
                data-reveal-delay={String(index * 0.08)}
                className="relative pl-11 lg:pl-0 lg:pt-12"
              >
                <span
                  className="absolute left-0 top-0 grid h-7 w-7 place-items-center rounded-full border border-[#93D486]/50 bg-[#12211A] font-mono text-[10px] font-semibold text-[#93D486]"
                  aria-hidden="true"
                >
                  {step.number}
                </span>
                {/* Konten diselang-seling supaya rute terasa seperti profil elevasi */}
                <div className={index % 2 === 1 ? "lg:mt-24" : ""}>
                  <h3 className="font-display text-[1.7rem] leading-none tracking-tight sm:text-[1.9rem]">
                    {step.title}
                  </h3>
                  <p className="mt-3 max-w-[19rem] text-[13px] leading-6 text-[#CFE3D3]/75 sm:text-sm sm:leading-7">
                    {step.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}