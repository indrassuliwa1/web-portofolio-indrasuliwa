import React from "react";
import SectionWrapper from "./SectionWrapper";
import { ABOUT_DATA } from "../../utils/sectionData";

export default function About() {
  return (
    <SectionWrapper
      id="about"
      index="01"
      eyebrow="Tentang"
      title="Profil singkat"
      subtitle="Pendekatan saya dalam membangun perangkat lunak web."
    >
      <div className="grid gap-12 md:grid-cols-12">
        <div className="md:col-span-7">
          <div className="space-y-5 text-[15px] leading-8 text-neutral-300">
            {ABOUT_DATA.bio.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <h3 className="mt-10 text-xs uppercase tracking-[0.2em] text-neutral-500">Area fokus</h3>
          <ul className="mt-4 space-y-3">
            {ABOUT_DATA.focus.map((point) => (
              <li key={point} className="flex gap-3 text-sm leading-relaxed text-neutral-400">
                <span className="mt-2 h-px w-4 shrink-0 bg-white/30" />
                {point}
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-10 md:col-span-5">
          <div>
            <h3 className="text-xs uppercase tracking-[0.2em] text-neutral-500">Pendidikan</h3>
            <p className="mt-4 font-heading text-lg font-medium text-white">
              {ABOUT_DATA.education.degree}
            </p>
            <p className="mt-1 text-sm text-neutral-400">{ABOUT_DATA.education.campus}</p>
            <p className="mt-1 text-sm text-neutral-600">IPK {ABOUT_DATA.education.gpa}</p>
          </div>

          <div>
            <h3 className="text-xs uppercase tracking-[0.2em] text-neutral-500">Keahlian</h3>
            <div className="mt-4 flex flex-wrap gap-2">
              {ABOUT_DATA.skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-md border border-white/10 px-2.5 py-1 text-xs text-neutral-300"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
