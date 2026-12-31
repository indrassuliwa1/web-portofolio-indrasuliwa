import React from "react";

/**
 * Penanda section vertikal di tepi halaman — seperti indeks lembar peta.
 * Hanya tampil di layar lebar; di ponsel heading yang memegang konteks.
 */
export default function SectionMarker({ number, label }) {
  return (
    <div
      className="pointer-events-none absolute left-4 top-24 z-10 hidden select-none lg:flex lg:flex-col lg:items-center lg:gap-3.5"
      aria-hidden="true"
    >
      <span className="rotate-180 font-mono text-[9px] font-medium tracking-[0.32em] opacity-45 [writing-mode:vertical-rl]">
        {number} — {label}
      </span>
      <span className="h-12 w-px bg-current opacity-30" />
      <span className="h-1.5 w-1.5 rounded-full bg-current opacity-50" />
    </div>
  );
}