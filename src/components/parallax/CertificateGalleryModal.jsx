import React, { useEffect, useMemo, useRef, useState } from "react";
import { X } from "lucide-react";
import {
  CERTIFICATE_CATEGORIES,
  CERTIFICATES_DATA,
} from "../../utils/sectionData";
import { useSpotlightArea } from "../../hooks/interactions";
import CertificateCard from "./CertificateCard";

export default function CertificateGalleryModal({
  open,
  suspended = false,
  onClose,
  onSelectCertificate,
}) {
  const [category, setCategory] = useState("Semua");
  const closeButtonRef = useRef(null);
  const bodyRef = useRef(null);
  const spotlightRef = useSpotlightArea();

  useEffect(() => {
    if (open) closeButtonRef.current?.focus();
  }, [open]);

  const handleSelectCategory = (nextCategory) => {
    setCategory(nextCategory);
    if (bodyRef.current) bodyRef.current.scrollTop = 0;
  };

  useEffect(() => {
    if (!open || suspended) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open, suspended, onClose]);

  const filtered = useMemo(() => {
    if (category === "Semua") return CERTIFICATES_DATA;
    return CERTIFICATES_DATA.filter((cert) => cert.category === category);
  }, [category]);

  if (!open) return null;

  const countFor = (cat) =>
    cat === "Semua"
      ? CERTIFICATES_DATA.length
      : CERTIFICATES_DATA.filter((cert) => cert.category === cat).length;

  return (
    <div
      className="modal-backdrop fixed inset-0 z-[65] flex items-center justify-center bg-[#0A1610]/85 p-3 backdrop-blur-md sm:p-6"
      role="presentation"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="certificate-gallery-title"
        className="modal-panel flex max-h-[93dvh] w-full max-w-6xl flex-col overflow-hidden rounded-[1.6rem] border border-[#93D486]/20 bg-[#14231A] text-[#EBF3DF] shadow-[0_45px_130px_-25px_rgba(0,0,0,0.9)] sm:rounded-[1.9rem]"
        onClick={(event) => event.stopPropagation()}
      >
        {/* Header + filter */}
        <div className="border-b border-white/10 px-5 py-5 sm:px-8 sm:py-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="font-mono text-[9.5px] font-medium uppercase tracking-[0.22em] text-[#93D486]">
                Koleksi Lengkap
              </p>
              <h2
                id="certificate-gallery-title"
                className="mt-1.5 font-display text-[2rem] leading-none tracking-tight sm:text-[2.5rem]"
              >
                Semua Sertifikat{" "}
                <span className="italic text-[#93D486]">({CERTIFICATES_DATA.length})</span>
              </h2>
            </div>
            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label="Tutup galeri sertifikat"
              className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-white/15 text-[#EBF3DF] transition duration-300 hover:border-[#93D486] hover:bg-[#93D486] hover:text-[#182C1F]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div
            className="mt-4 flex flex-wrap gap-2"
            role="group"
            aria-label="Filter kategori sertifikat"
          >
            {CERTIFICATE_CATEGORIES.map((cat) => {
              const isActive = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => handleSelectCategory(cat)}
                  aria-pressed={isActive}
                  className={`rounded-full border px-3.5 py-1.5 text-[11px] font-medium transition duration-300 ${
                    isActive
                      ? "border-[#93D486] bg-[#93D486] text-[#182C1F]"
                      : "border-white/15 bg-white/[0.04] text-white/70 hover:border-white/40 hover:text-white"
                  }`}
                >
                  {cat}
                  <span className="ml-1.5 opacity-60">{countFor(cat)}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Grid sertifikat */}
        <div ref={bodyRef} className="min-h-0 flex-1 overflow-y-auto p-4 sm:p-7" data-lenis-prevent>
          <div ref={spotlightRef} className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((cert) => (
              <div key={cert.id} className="h-full">
                <CertificateCard cert={cert} onSelect={onSelectCertificate} compact />
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between gap-3 border-t border-white/10 bg-[#101E15] px-5 py-3.5 font-mono text-[9.5px] uppercase tracking-[0.18em] text-white/45 sm:px-8">
          <span>{filtered.length} sertifikat ditampilkan</span>
          <span className="hidden sm:inline">
            Klik kartu untuk memperbesar · ESC untuk menutup
          </span>
        </div>
      </div>
    </div>
  );
}
