import React, { useEffect, useRef } from "react";
import gsap from "gsap";

// Dua kurva organik bergantian — dipakai sebagai cincin kontur topografis.
const SHAPES = [
  "M120 16 C164 10 204 38 216 80 C228 122 210 168 170 190 C130 212 78 204 52 172 C26 140 28 90 56 56 C74 34 96 20 120 16 Z",
  "M114 26 C150 8 200 32 218 74 C236 116 220 166 182 190 C144 214 90 212 58 182 C26 152 24 96 50 60 C66 38 92 32 114 26 Z",
];

const CENTER_X = 124;
const CENTER_Y = 118;

function seeded(value) {
  const x = Math.sin(value * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
}

/**
 * Garis kontur ala peta topografi — motif tanda tangan portofolio
 * "lapisan demi lapisan". Setiap cincin mendapat jitter seeded supaya
 * tidak ada dua medan kontur yang identik.
 *
 * Medannya hidup: bernapas pelan (CSS), dan saat pointer bergerak di
 * section-nya, seluruh medan + titik ukur bergerak halus ke arah kursor.
 */
export default function ContourField({ className = "", rings = 7, seed = 1, parallax }) {
  const svgRef = useRef(null);
  const driftRef = useRef(null);
  const pointRef = useRef(null);

  /* ---------------------------------------------------------------- */
  /*  Cursor drift: medan condong tipis mengikuti kursor di section.   */
  /* ---------------------------------------------------------------- */
  useEffect(() => {
    const svg = svgRef.current;
    const host = svg?.parentElement;
    const drift = driftRef.current;
    const point = pointRef.current;
    if (!svg || !host || !drift || !point) return undefined;
    if (!window.matchMedia("(pointer: fine)").matches) return undefined;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;

    const fieldX = gsap.quickTo(drift, "x", { duration: 1.2, ease: "power3.out" });
    const fieldY = gsap.quickTo(drift, "y", { duration: 1.2, ease: "power3.out" });
    const pointX = gsap.quickTo(point, "x", { duration: 0.9, ease: "power3.out" });
    const pointY = gsap.quickTo(point, "y", { duration: 0.9, ease: "power3.out" });

    const handleMove = (event) => {
      const rect = svg.getBoundingClientRect();
      // Pusat medan di ruang layar (dengan drift saat ini sebagai baseline).
      const baseX = rect.left + rect.width / 2 - (gsap.getProperty(drift, "x") || 0);
      const baseY = rect.top + rect.height / 2 - (gsap.getProperty(drift, "y") || 0);
      const dx = gsap.utils.clamp(-1.4, 1.4, (event.clientX - baseX) / (rect.width || 1));
      const dy = gsap.utils.clamp(-1.4, 1.4, (event.clientY - baseY) / (rect.height || 1));

      fieldX(dx * 12);
      fieldY(dy * 10);
      // Titik ukur melangkah lebih jauh — seperti surveyor yang bergerak.
      pointX(dx * 30);
      pointY(dy * 24);
    };

    const handleLeave = () => {
      fieldX(0);
      fieldY(0);
      pointX(0);
      pointY(0);
    };

    host.addEventListener("pointermove", handleMove);
    host.addEventListener("pointerleave", handleLeave);
    return () => {
      host.removeEventListener("pointermove", handleMove);
      host.removeEventListener("pointerleave", handleLeave);
      gsap.killTweensOf([drift, point]);
    };
  }, []);

  const steps = Array.from({ length: rings }, (_, index) => {
    const scale = 1 - (index * 0.84) / rings;
    const jitterX = (seeded(seed * 3.7 + index * 7.3) - 0.5) * 9;
    const jitterY = (seeded(seed * 1.9 + index * 3.1) - 0.5) * 7;
    return {
      key: index,
      shape: SHAPES[index % SHAPES.length],
      transform:
        `translate(${CENTER_X + jitterX} ${CENTER_Y + jitterY}) ` +
        `scale(${scale.toFixed(3)}) translate(${-CENTER_X} ${-CENTER_Y})`,
      opacity: (0.55 + seeded(seed + index * 11.7) * 0.45).toFixed(2),
    };
  });

  return (
    <svg
      ref={svgRef}
      data-parallax={parallax}
      className={`contour-field pointer-events-none ${className}`}
      viewBox="0 0 240 240"
      fill="none"
      aria-hidden="true"
    >
      <g ref={driftRef}>
        {/* Cincin bernapas: scale pelan lewat CSS (reduced motion otomatis mati) */}
        <g className="contour-breath" stroke="currentColor" strokeWidth="1">
          {steps.map((step) => (
            <path
              key={step.key}
              d={step.shape}
              transform={step.transform}
              opacity={step.opacity}
              vectorEffect="non-scaling-stroke"
            />
          ))}
        </g>
        {/* Titik ukur (survey point) + crosshair */}
        <g ref={pointRef}>
          <circle cx={CENTER_X} cy={CENTER_Y} r="2.2" fill="currentColor" opacity="0.75" />
          <path
            d={`M${CENTER_X} ${CENTER_Y - 11} V${CENTER_Y + 11} M${CENTER_X - 11} ${CENTER_Y} H${
              CENTER_X + 11
            }`}
            stroke="currentColor"
            strokeWidth="1"
            vectorEffect="non-scaling-stroke"
            opacity="0.45"
          />
        </g>
      </g>
    </svg>
  );
}