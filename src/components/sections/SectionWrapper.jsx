import React from "react";
import { motion } from "framer-motion";
import { cn } from "../../utils/cn";

const reveal = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
};

export default function SectionWrapper({
  id,
  index,
  eyebrow,
  title,
  subtitle,
  children,
  className = "",
  ...props
}) {
  return (
    <motion.section
      id={id}
      variants={reveal}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.1 }}
      className={cn("scroll-mt-24 border-t border-white/10 py-16 md:py-24", className)}
      {...props}
    >
      <div className="mb-12 grid gap-5 md:mb-16 md:grid-cols-12">
        <div className="flex items-center gap-3 md:col-span-3">
          {index && <span className="font-mono text-xs text-neutral-600">{index}</span>}
          <span className="h-px w-8 bg-white/20" />
          <p className="text-xs uppercase tracking-[0.2em] text-neutral-500">{eyebrow}</p>
        </div>
        <div className="space-y-3 md:col-span-9">
          <h2 className="font-heading text-3xl font-semibold tracking-tight text-white md:text-4xl">
            {title}
          </h2>
          {subtitle && (
            <p className="max-w-2xl text-sm leading-relaxed text-neutral-400 md:text-base">
              {subtitle}
            </p>
          )}
        </div>
      </div>

      {children}
    </motion.section>
  );
}
