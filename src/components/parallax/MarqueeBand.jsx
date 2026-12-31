import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { getScrollVelocity } from "../../hooks/interactions";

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
          className="flex items-center gap-6 px-6 font-display text-[1.65rem] leading-none tracking-tight text-[#EBF3DF] sm:gap-7 sm:px-7 sm:text-[2rem]"
        >
          {word}
          <span className="font-sans text-[0.65rem] text-[#93D486] sm:text-xs">✦</span>
        </span>
      ))}
    </div>
  );
}

export default function MarqueeBand() {
  const wrapperRef = useRef(null);
  const trackRef = useRef(null);

  /* -------------------------------------------------------------------- */
  /*  Marquee tanpa CSS animation: loop GSAP yang kecepatannya naik      */
  /*  mengikuti kecepatan scroll, plus penjeda saat kursor hover.         */
  /* -------------------------------------------------------------------- */
  useEffect(() => {
    const wrapper = wrapperRef.current;
    const track = trackRef.current;
    if (!wrapper || !track) return undefined;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;

    const tween = gsap.to(track, {
      xPercent: -50,
      repeat: -1,
      ease: "none",
      duration: 42,
    });

    let frame = 0;
    const tick = () => {
      const boost = 1 + Math.min(Math.abs(getScrollVelocity()) / 14, 2.2);
      tween.timeScale(tween.timeScale() + (boost - tween.timeScale()) * 0.12);
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);

    const handleEnter = () => tween.pause();
    const handleLeave = () => tween.resume();
    wrapper.addEventListener("mouseenter", handleEnter);
    wrapper.addEventListener("mouseleave", handleLeave);

    return () => {
      cancelAnimationFrame(frame);
      wrapper.removeEventListener("mouseenter", handleEnter);
      wrapper.removeEventListener("mouseleave", handleLeave);
      tween.kill();
      gsap.set(track, { xPercent: 0 });
    };
  }, []);

  return (
    <div
      ref={wrapperRef}
      className="relative z-20 overflow-hidden border-y border-[#EBF3DF]/10 bg-[#14211A] py-4 sm:py-5"
      aria-label="Teknologi yang saya gunakan"
    >
      <div ref={trackRef} className="flex w-max items-center whitespace-nowrap">
        <MarqueeGroup />
        <MarqueeGroup hidden />
      </div>
    </div>
  );
}