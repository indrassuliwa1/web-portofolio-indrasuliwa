import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { PERSONAL_INFO } from "../../utils/sectionData";

export default function LoadingCurtain({ stageReady }) {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    let raf;
    let current = 0;

    const tick = () => {
      const target = stageReady ? 100 : 84;
      current += (target - current) * (stageReady ? 0.16 : 0.06);
      const rounded = Math.min(100, Math.round(current));
      setProgress(rounded);

      if (stageReady && rounded >= 99) {
        setProgress(100);
        setTimeout(() => setVisible(false), 380);
        return;
      }
      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [stageReady]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] } }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-between bg-[#EFE7DA] px-6 py-10 text-[#241912]"
        >
          {/* Top Playbill Header */}
          <p className="font-mono text-[11px] uppercase tracking-[0.32em] text-[#7A5C46]">
            A Miniature Theater in Six Acts
          </p>

          {/* Center Marionette String Emblem */}
          <div className="flex flex-col items-center text-center">
            <motion.svg
              viewBox="0 0 120 120"
              className="mb-6 h-20 w-20 text-[#4A3425]"
              animate={{ rotate: [-3, 3, -3] }}
              transition={{ duration: 3.6, repeat: Infinity, ease: "easeInOut" }}
            >
              <line x1="22" y1="24" x2="98" y2="24" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" />
              <line x1="60" y1="14" x2="60" y2="34" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" />
              <line x1="34" y1="24" x2="40" y2="96" stroke="#8C6548" strokeWidth="1.2" strokeDasharray="3 3" />
              <line x1="60" y1="34" x2="60" y2="86" stroke="#8C6548" strokeWidth="1.2" />
              <line x1="86" y1="24" x2="80" y2="96" stroke="#8C6548" strokeWidth="1.2" strokeDasharray="3 3" />
              <circle cx="60" cy="88" r="8" fill="#9E4B3B" />
            </motion.svg>

            <h1 className="font-serif text-4xl italic tracking-tight text-[#241912] sm:text-5xl">
              {PERSONAL_INFO.name}
            </h1>
            <p className="mt-2 font-sans text-xs tracking-[0.22em] uppercase text-[#6B5344]">
              Preparing the Wooden Stage
            </p>

            {/* Delicate Thread Progress Bar */}
            <div className="mt-7 h-[1.5px] w-48 overflow-hidden bg-[#D5C6B0]">
              <div
                className="h-full bg-[#4A3425] transition-all duration-150"
                style={{ width: `${progress}%` }}
              />
            </div>
            <span className="mt-2.5 font-mono text-[11px] tracking-widest text-[#7A5C46]">
              {String(progress).padStart(3, "0")}%
            </span>
          </div>

          {/* Bottom Footnote */}
          <p className="font-serif text-sm italic text-[#7A5C46]">
            Bandung, Indonesia
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
