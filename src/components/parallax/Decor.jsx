import React from "react";

function seeded(value) {
  const x = Math.sin(value * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
}

/**
 * Lapisan bintang ringan berbasis CSS (tanpa canvas / WebGL).
 * Posisi dibuat deterministik supaya tidak berubah antar-render.
 */
export function Stars({ count = 28, seed = 1, className = "" }) {
  const stars = Array.from({ length: count }, (_, index) => {
    const base = seed * 97 + index * 13;
    return {
      left: `${(seeded(base + 1) * 100).toFixed(2)}%`,
      top: `${(seeded(base + 2) * 100).toFixed(2)}%`,
      size: `${(1.2 + seeded(base + 3) * 2.2).toFixed(2)}px`,
      opacity: 0.25 + seeded(base + 4) * 0.55,
      duration: `${(3.2 + seeded(base + 5) * 3.8).toFixed(2)}s`,
      delay: `${(seeded(base + 6) * 5).toFixed(2)}s`,
    };
  });

  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden="true">
      {stars.map((star, index) => (
        <span
          key={index}
          className="animate-twinkle absolute rounded-full bg-[#F7F1E7]"
          style={{
            left: star.left,
            top: star.top,
            width: star.size,
            height: star.size,
            opacity: star.opacity,
            animationDuration: star.duration,
            animationDelay: star.delay,
          }}
        />
      ))}
    </div>
  );
}

/**
 * Matahari / planet dengan cincin orbit — dipakai di hero & kontak.
 */
export function OrbitDisc({ className = "", tone = "sun" }) {
  const isSun = tone === "sun";
  return (
    <div className={`pointer-events-none aspect-square ${className}`} aria-hidden="true">
      <div
        className="animate-spin-slower absolute inset-0 rounded-full border border-dashed"
        style={{ borderColor: isSun ? "rgba(201,80,47,0.28)" : "rgba(232,180,90,0.22)" }}
      />
      <div
        className="absolute inset-[9%] rounded-full border"
        style={{ borderColor: isSun ? "rgba(201,80,47,0.2)" : "rgba(232,180,90,0.16)" }}
      />
      <div
        className="absolute inset-[16%] rounded-full"
        style={{
          background: isSun
            ? "radial-gradient(circle at 35% 28%, #FFE8B8 0%, #F6BE66 36%, #E77443 72%, #C94E2C 100%)"
            : "radial-gradient(circle at 38% 30%, #F7C77A 0%, #E0754A 44%, #8E3B47 78%, #3A2138 100%)",
          boxShadow: isSun
            ? "0 40px 120px -20px rgba(214, 90, 58, 0.55)"
            : "0 40px 140px -30px rgba(224, 117, 74, 0.45)",
        }}
      />
      <div className="absolute right-[23%] top-[20%] h-[8%] w-[8%] rounded-full bg-white/50 blur-[2px]" />
    </div>
  );
}
