import { useCallback, useEffect, useRef } from "react";
import gsap from "gsap";

/**
 * Callback ref untuk area spotlight: cukup satu listener mousemove per area,
 * lalu glow mengikuti kursor pada kartu `.spotlight` terdekat di dalamnya.
 */
export function useSpotlightArea() {
  return useCallback((node) => {
    if (!node || window.matchMedia("(pointer: coarse)").matches) return undefined;

    const handleMove = (event) => {
      const card =
        event.target instanceof Element ? event.target.closest(".spotlight") : null;
      if (!card || !node.contains(card)) return;

      const rect = card.getBoundingClientRect();
      card.style.setProperty("--spot-x", `${event.clientX - rect.left}px`);
      card.style.setProperty("--spot-y", `${event.clientY - rect.top}px`);
    };

    node.addEventListener("mousemove", handleMove);
    return () => node.removeEventListener("mousemove", handleMove);
  }, []);
}

/**
 * Ref magnetik: elemen sedikit "tertarik" mengikuti kursor saat dihover,
 * lalu kembali ke posisi awal saat kursor pindah keluar.
 */
export function useMagneticRef(strength = 0.3) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    if (window.matchMedia("(pointer: coarse)").matches) return undefined;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;

    const base = { x: 0, y: 0 };
    let frame = 0;

    const handleMove = (event) => {
      const rect = el.getBoundingClientRect();
      // Kurangi translate yang sudah diterapkan supaya titik tengah tidak
      // bergeser (feedback loop) ketika elemen bergerak mengikuti kursor.
      const centerX = rect.left + rect.width / 2 - base.x;
      const centerY = rect.top + rect.height / 2 - base.y;
      const targetX = (event.clientX - centerX) * strength;
      const targetY = (event.clientY - centerY) * strength;

      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        base.x = targetX;
        base.y = targetY;
        el.style.transform = `translate(${targetX.toFixed(1)}px, ${targetY.toFixed(1)}px)`;
      });
    };

    const handleLeave = () => {
      cancelAnimationFrame(frame);
      base.x = 0;
      base.y = 0;
      el.style.transform = "translate(0px, 0px)";
    };

    el.style.willChange = "transform";
    el.addEventListener("mousemove", handleMove);
    el.addEventListener("mouseleave", handleLeave);

    return () => {
      cancelAnimationFrame(frame);
      el.style.willChange = "";
      el.style.transform = "";
      el.removeEventListener("mousemove", handleMove);
      el.removeEventListener("mouseleave", handleLeave);
    };
  }, [strength]);

  return ref;
}

/* ------------------------------------------------------------------------ */
/*  Parallax cursor global                                                   */
/* ------------------------------------------------------------------------ */

const HERO_STRENGTH = 160;
const AMBIENT_STRENGTH = 70;

/**
 * Semua lapisan `[data-parallax]` di seluruh halaman mengikuti cursor.
 * Di dalam hero kekuatannya penuh; di section lain lebih ambient.
 * Sumbu Y hanya diberikan di luar hero — di dalam hero `y` dimiliki
 * ScrollTrigger, jadi tidak berebut properti transform yang sama.
 */
export function useCursorParallax() {
  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return undefined;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;

    const layers = gsap.utils.toArray("[data-parallax]").map((el) => {
      const inHero = Boolean(el.closest("[data-parallax-hero]"));
      return {
        el,
        xTo: gsap.quickTo(el, "x", { duration: 0.9, ease: "power3.out" }),
        yTo: inHero ? null : gsap.quickTo(el, "y", { duration: 1.1, ease: "power3.out" }),
        depth: parseFloat(el.dataset.parallax || "0"),
        strength: inHero ? HERO_STRENGTH : AMBIENT_STRENGTH,
      };
    });

    let frame = 0;
    const handleMove = (event) => {
      const nx = event.clientX / window.innerWidth - 0.5;
      const ny = event.clientY / window.innerHeight - 0.5;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        layers.forEach(({ xTo, yTo, depth, strength }) => {
          if (!depth) return;
          xTo(nx * depth * strength);
          if (yTo) yTo(ny * depth * strength * 0.6);
        });
      });
    };

    window.addEventListener("mousemove", handleMove);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("mousemove", handleMove);
      gsap.killTweensOf(layers.map((layer) => layer.el));
    };
  }, []);
}

/* ------------------------------------------------------------------------ */
/*  Kecepatan scroll (satu listener bersama untuk semua konsumen)            */
/* ------------------------------------------------------------------------ */

let velocity = 0;
let decayFrame = 0;

export function getScrollVelocity() {
  return velocity;
}

export function useScrollVelocityTracking() {
  useEffect(() => {
    let lastY = window.scrollY;

    const decay = () => {
      velocity *= 0.86;
      if (Math.abs(velocity) < 0.05) {
        velocity = 0;
        decayFrame = 0;
        return;
      }
      decayFrame = requestAnimationFrame(decay);
    };

    const handleScroll = () => {
      velocity += window.scrollY - lastY;
      lastY = window.scrollY;
      if (!decayFrame) decayFrame = requestAnimationFrame(decay);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (decayFrame) cancelAnimationFrame(decayFrame);
      decayFrame = 0;
      velocity = 0;
    };
  }, []);
}

/* ------------------------------------------------------------------------ */
/*  Skew mengikuti kecepatan scroll pada medan kontur                        */
/* ------------------------------------------------------------------------ */

export function useVelocitySkew() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;

    const elements = gsap.utils.toArray(".contour-field");
    if (!elements.length) return undefined;

    let frame = 0;
    let current = 0;

    const tick = () => {
      const target = gsap.utils.clamp(-2, 2, getScrollVelocity() * 0.03);
      current += (target - current) * 0.15;

      if (Math.abs(current) > 0.01 || Math.abs(target) > 0.01) {
        elements.forEach((el) => gsap.set(el, { skewX: current }));
      }

      frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      gsap.set(elements, { skewX: 0 });
    };
  }, []);
}