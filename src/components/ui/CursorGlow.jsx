import React, { useEffect, useRef } from "react";
import gsap from "gsap";

/**
 * Titik pengikut cursor — aksen halus yang melebar di atas elemen
 * interaktif (tautan, tombol, kartu). Hanya untuk pointer presisi;
 * di layar sentuh komponen ini tidak merender apa pun.
 */
export default function CursorGlow() {
  const dotRef = useRef(null);
  const haloRef = useRef(null);

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return undefined;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;

    const dot = dotRef.current;
    const halo = haloRef.current;
    if (!dot || !halo) return undefined;

    const dotX = gsap.quickTo(dot, "x", { duration: 0.16, ease: "power2.out" });
    const dotY = gsap.quickTo(dot, "y", { duration: 0.16, ease: "power2.out" });
    const haloX = gsap.quickTo(halo, "x", { duration: 0.45, ease: "power3.out" });
    const haloY = gsap.quickTo(halo, "y", { duration: 0.45, ease: "power3.out" });

    let visible = false;
    const handleMove = (event) => {
      if (!visible) {
        visible = true;
        gsap.to([dot, halo], { autoAlpha: 1, duration: 0.3 });
      }
      dotX(event.clientX);
      dotY(event.clientY);
      haloX(event.clientX);
      haloY(event.clientY);

      const interactive =
        event.target instanceof Element &&
        event.target.closest("a, button, [role='button'], input, textarea, select");
      gsap.to(halo, {
        scale: interactive ? 2.1 : 1,
        opacity: interactive ? 0.55 : 0.3,
        duration: 0.35,
        ease: "power3.out",
      });
    };

    const handleLeave = () => {
      visible = false;
      gsap.to([dot, halo], { autoAlpha: 0, duration: 0.25 });
    };

    window.addEventListener("mousemove", handleMove);
    document.documentElement.addEventListener("mouseleave", handleLeave);
    return () => {
      window.removeEventListener("mousemove", handleMove);
      document.documentElement.removeEventListener("mouseleave", handleLeave);
      gsap.killTweensOf([dot, halo]);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-[90] hidden lg:block" aria-hidden="true">
      <span
        ref={haloRef}
        className="cursor-glow-halo absolute -ml-4 -mt-4 block h-8 w-8 rounded-full bg-[#64B37C]/40 opacity-0 blur-[2px]"
      />
      <span
        ref={dotRef}
        className="absolute -ml-[3px] -mt-[3px] block h-1.5 w-1.5 rounded-full bg-[#3F7A49] opacity-0"
      />
    </div>
  );
}