import React from "react";
import { certImageUrl } from "../../utils/sectionData";

export default function CertificateCard({ cert, onSelect, compact = false }) {
  return (
    <button
      type="button"
      onClick={() => onSelect(cert.id)}
      aria-label={`Perbesar sertifikat: ${cert.title}`}
      className="spotlight spotlight-ink group relative flex h-full w-full cursor-zoom-in flex-col rounded-[1.4rem] border border-white/10 bg-[#EEF6E0] p-2.5 text-left text-[#14211A] shadow-[0_26px_50px_-28px_rgba(0,0,0,0.75)] transition duration-500 hover:-translate-y-1.5 hover:rotate-[-0.6deg] hover:shadow-[0_34px_55px_-24px_rgba(0,0,0,0.85)]"
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[1rem] bg-[#D8E7C5]">
        <img
          src={certImageUrl(cert.image)}
          alt={cert.title}
          loading="lazy"
          className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.06]"
        />
        <span className="absolute right-2.5 top-2.5 rounded-full border border-white/20 bg-[#14211A]/70 px-2.5 py-0.5 font-mono text-[9px] font-semibold text-[#EBF3DF] backdrop-blur-sm">
          {cert.date}
        </span>
      </div>
      <div className="flex flex-1 flex-col px-1.5 pb-1 pt-3">
        <p className="font-mono text-[8.5px] font-medium uppercase tracking-[0.18em] text-[#4B8254]">
          {cert.category}
        </p>
        <h3
          className={`mt-1.5 line-clamp-2 font-display leading-[1.12] tracking-tight text-[#14211A] transition-colors duration-300 group-hover:text-[#3F7A49] ${
            compact ? "text-[1.1rem]" : "text-[1.25rem]"
          }`}
        >
          {cert.title}
        </h3>
        <p className="mt-auto truncate pt-2.5 font-mono text-[9px] uppercase tracking-[0.08em] text-[#6E7B61]">
          {cert.issuer}
        </p>
      </div>
    </button>
  );
}
