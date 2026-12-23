import React from "react";
import { AnimatePresence, motion } from "framer-motion";

// Dramatic dimensional shift overlay when crossing between the Warm Theater and the Dark Dimension
export default function DimensionRiftOverlay({ transitionMode }) {
  const isEnteringDark = transitionMode === "entering-dark";
  const isReturningWarm = transitionMode === "returning-warm";
  const visible = isEnteringDark || isReturningWarm;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.32, ease: "easeInOut" }}
          className={`fixed inset-0 z-[70] flex flex-col items-center justify-center px-6 text-center ${
            isEnteringDark
              ? "bg-[#05060a] text-[#F2EAE0]"
              : "bg-[#EFE7DA] text-[#1A110B]"
          }`}
        >
          {/* Subtle glowing dimensional crack line */}
          <motion.div
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: 1, opacity: 1 }}
            exit={{ scaleX: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className={`mb-5 h-[2px] w-44 ${
              isEnteringDark
                ? "bg-gradient-to-r from-transparent via-[#dc2626] to-transparent shadow-[0_0_24px_#dc2626]"
                : "bg-gradient-to-r from-transparent via-[#B5893E] to-transparent"
            }`}
          />

          <p
            className={`font-mono text-[11px] font-bold uppercase tracking-[0.34em] ${
              isEnteringDark ? "text-[#e05252]" : "text-[#8A6220]"
            }`}
          >
            {isEnteringDark ? "Dimensional Rift · Act IV" : "Awakening · Returning to Stage"}
          </p>

          <h2 className="mt-2 font-serif text-3xl font-bold italic sm:text-5xl">
            {isEnteringDark
              ? "Memasuki Dimensi Karya..."
              : "Kembali ke Panggung Utama..."}
          </h2>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
