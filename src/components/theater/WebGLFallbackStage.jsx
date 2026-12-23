import React from "react";
import { NIGHT_SCENE_START } from "../../utils/sectionData";

// Illustrated Paper-Theater SVG Fallback if WebGL is unsupported or disabled
export default function WebGLFallbackStage({ activeSceneIndex = 0 }) {
  const isNight = activeSceneIndex >= NIGHT_SCENE_START;
  const isSunset = activeSceneIndex === 4;

  const bgGradient = isNight
    ? "radial-gradient(circle at 50% 35%, rgba(60, 70, 99, 0.92) 0%, rgba(20, 26, 42, 1) 80%)"
    : isSunset
    ? "radial-gradient(circle at 50% 42%, rgba(240, 169, 138, 0.85) 0%, rgba(189, 127, 105, 0.95) 75%)"
    : "radial-gradient(circle at 50% 45%, rgba(255, 248, 235, 0.92) 0%, rgba(223, 211, 192, 0.7) 58%, rgba(140, 101, 72, 0.25) 100%)";

  return (
    <div
      className="fixed inset-0 z-0 overflow-hidden transition-colors duration-700"
      style={{ backgroundColor: isNight ? "#141A2A" : isSunset ? "#BD7F69" : "#EFE7DA" }}
    >
      {/* Soft radial spotlight */}
      <div className="absolute inset-0 transition-all duration-700" style={{ background: bgGradient }} />

      {/* Decorative Theatrical Proscenium Curtains */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-[#8C3F30]/25 to-transparent sm:w-24" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-[#8C3F30]/25 to-transparent sm:w-24" />

      {/* Minimalist Vector Wooden Marionette Silhouette */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-40 sm:opacity-60">
        <svg
          viewBox="0 0 260 420"
          className="h-[68vh] w-auto transition-transform duration-700 ease-out"
          style={{
            transform: `translateX(${(activeSceneIndex % 2 === 0 ? 1 : -1) * (activeSceneIndex === 0 ? 0 : 36)}px)`,
          }}
        >
          <rect x="75" y="18" width="110" height="8" rx="3" fill="#563B29" />
          <line x1="130" y1="26" x2="130" y2="106" stroke="#7A6552" strokeWidth="1.2" strokeDasharray="3 2" />
          <line x1="88" y1="26" x2="82" y2="232" stroke="#7A6552" strokeWidth="1.2" />
          <line x1="172" y1="26" x2="182" y2="215" stroke="#7A6552" strokeWidth="1.2" />
          <line x1="112" y1="26" x2="112" y2="295" stroke="#7A6552" strokeWidth="1" opacity="0.6" />
          <line x1="148" y1="26" x2="148" y2="295" stroke="#7A6552" strokeWidth="1" opacity="0.6" />

          <ellipse cx="132" cy="105" rx="26" ry="10" fill="#9B4839" transform="rotate(-8 132 105)" />
          <circle cx="130" cy="128" r="23" fill="#DFB992" stroke="#563B29" strokeWidth="2" />
          <circle cx="123" cy="125" r="2.5" fill="#241912" />
          <circle cx="137" cy="125" r="2.5" fill="#241912" />

          <rect x="108" y="158" width="44" height="68" rx="14" fill="#4B6478" stroke="#563B29" strokeWidth="2" />
          <circle cx="130" cy="176" r="2.5" fill="#C99E52" />
          <circle cx="130" cy="190" r="2.5" fill="#C99E52" />
          <circle cx="130" cy="204" r="2.5" fill="#C99E52" />

          <circle cx="102" cy="168" r="6" fill="#563B29" />
          <rect x="86" y="172" width="11" height="58" rx="5" fill="#DFB992" transform="rotate(14 92 172)" />
          <circle cx="158" cy="168" r="6" fill="#563B29" />
          <rect x="163" y="172" width="11" height="58" rx="5" fill="#DFB992" transform="rotate(-22 168 172)" />

          <circle cx="118" cy="232" r="6" fill="#563B29" />
          <rect x="112" y="238" width="12" height="92" rx="6" fill="#DFB992" />
          <ellipse cx="116" cy="336" rx="12" ry="6" fill="#563B29" />

          <circle cx="142" cy="232" r="6" fill="#563B29" />
          <rect x="136" y="238" width="12" height="92" rx="6" fill="#DFB992" />
          <ellipse cx="144" cy="336" rx="12" ry="6" fill="#563B29" />

          <ellipse cx="130" cy="348" rx="88" ry="14" fill="#C99C72" opacity="0.45" />
        </svg>
      </div>
    </div>
  );
}
