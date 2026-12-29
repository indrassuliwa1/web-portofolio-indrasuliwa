import React from "react";

const STACK_WORDS = [
  "React",
  "Tailwind CSS",
  "GSAP",
  "Laravel",
  "REST API",
  "MySQL",
  "PostgreSQL",
  "Python",
  "Computer Vision",
  "Flutter",
  "Cybersecurity",
  "JavaScript",
];

function MarqueeGroup({ hidden = false }) {
  return (
    <div className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {STACK_WORDS.map((word) => (
        <span
          key={word}
          className="flex items-center gap-6 px-6 font-display text-[1.65rem] leading-none tracking-tight text-[#F7F1E7] sm:gap-7 sm:px-7 sm:text-[2rem]"
        >
          {word}
          <span className="font-sans text-[0.65rem] text-[#E8B45A] sm:text-xs">✦</span>
        </span>
      ))}
    </div>
  );
}

export default function MarqueeBand() {
  return (
    <div
      className="pause-hover relative z-20 overflow-hidden border-y border-[#F7F1E7]/10 bg-[#17130F] py-4 sm:py-5"
      aria-label="Teknologi yang saya gunakan"
    >
      <div className="animate-marquee flex w-max items-center whitespace-nowrap">
        <MarqueeGroup />
        <MarqueeGroup hidden />
      </div>
    </div>
  );
}
