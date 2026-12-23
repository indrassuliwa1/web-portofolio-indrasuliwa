import React from "react";
import { ArrowUpRight } from "lucide-react";
import GlassCard from "./GlassCard";
import { PERSONAL_INFO } from "../../utils/sectionData";

export default function ContactSection() {
  return (
    <GlassCard className="flex flex-col gap-6 p-8 sm:flex-row sm:items-end sm:justify-between sm:p-10">
      <div>
        <p className="text-xs uppercase tracking-[0.25em] text-neutral-500">Kontak</p>
        <h2 className="mt-3 font-heading text-2xl font-medium text-white sm:text-3xl">
          Mari bangun sesuatu bersama.
        </h2>
        <p className="mt-3 max-w-xl text-sm leading-7 text-neutral-400">
          Saya terbuka untuk diskusi mengenai proyek, kerja sama, atau peluang pengembangan web.
        </p>
      </div>
      <a
        href={`mailto:${PERSONAL_INFO.email}`}
        className="inline-flex shrink-0 items-center gap-2 border-b border-white/30 pb-1 text-sm text-white hover:border-white"
      >
        Kirim email <ArrowUpRight className="w-4 h-4" />
      </a>
    </GlassCard>
  );
}
