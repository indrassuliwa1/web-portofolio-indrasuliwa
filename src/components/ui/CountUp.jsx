import React, { useEffect, useRef, useState } from "react";

function zeroText(value) {
  if (value.includes(".")) return (0).toFixed(value.split(".")[1].length);
  return "0".padStart(value.length, "0");
}

function formatText(value, current) {
  if (value.includes(".")) return current.toFixed(value.split(".")[1].length);
  return String(Math.round(current)).padStart(value.length, "0");
}

/**
 * Angka yang menghitung naik dari nol saat pertama kali terlihat di layar.
 * Mendukung desimal ("3.83") maupun zero-padding ("04").
 */
export default function CountUp({ value, duration = 1400 }) {
  const ref = useRef(null);
  const [display, setDisplay] = useState(() =>
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ? value
      : zeroText(value)
  );

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;

    const target = Number.parseFloat(value);
    if (Number.isNaN(target)) return undefined;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;

    let frame = 0;
    let startTime = 0;

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        observer.disconnect();
        startTime = performance.now();

        const tick = (now) => {
          const progress = Math.min(1, (now - startTime) / duration);
          const eased = 1 - Math.pow(1 - progress, 3);
          setDisplay(formatText(value, target * eased));
          if (progress < 1) {
            frame = requestAnimationFrame(tick);
          } else {
            setDisplay(value);
          }
        };

        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.5 }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [value, duration]);

  return (
    <span ref={ref}>
      {display}
    </span>
  );
}