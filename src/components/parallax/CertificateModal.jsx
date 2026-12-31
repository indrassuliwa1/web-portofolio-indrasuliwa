import React, { useEffect, useRef } from "react";
import { Award, ChevronLeft, ChevronRight, X } from "lucide-react";
import { CERTIFICATES_DATA, certImageUrl } from "../../utils/sectionData";

export default function CertificateModal({ certificate, onClose, onSelectCertificate }) {
  const closeButtonRef = useRef(null);

  useEffect(() => {
    if (!certificate) return undefined;
    closeButtonRef.current?.focus();
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose();
        return;
      }
      const index = CERTIFICATES_DATA.findIndex((item) => item.id === certificate.id);
      if (index === -1) return;
      if (event.key === "ArrowRight") {
        const next = CERTIFICATES_DATA[(index + 1) % CERTIFICATES_DATA.length];
        onSelectCertificate(next.id);
      } else if (event.key === "ArrowLeft") {
        const previous =
          CERTIFICATES_DATA[
            (index - 1 + CERTIFICATES_DATA.length) % CERTIFICATES_DATA.length
          ];
        onSelectCertificate(previous.id);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [certificate, onClose, onSelectCertificate]);

  if (!certificate) return null;

  const currentIndex = CERTIFICATES_DATA.findIndex((item) => item.id === certificate.id);
  const total = CERTIFICATES_DATA.length;

  const goPrevious = () => {
    const previous = CERTIFICATES_DATA[(currentIndex - 1 + total) % total];
    onSelectCertificate(previous.id);
  };

  const goNext = () => {
    const next = CERTIFICATES_DATA[(currentIndex + 1) % total];
    onSelectCertificate(next.id);
  };

  return (
    <div
      className="modal-backdrop fixed inset-0 z-[70] flex items-center justify-center bg-[#0A1610]/85 p-3 backdrop-blur-md sm:p-6"
      role="presentation"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="certificate-modal-title"
        className="modal-panel flex max-h-[93dvh] w-full max-w-4xl flex-col overflow-hidden rounded-[1.6rem] border border-[#93D486]/20 bg-[#17261D] text-[#EBF3DF] shadow-[0_40px_120px_-20px_rgba(0,0,0,0.9)] sm:rounded-[1.9rem]"
        onClick={(event) => event.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-white/10 px-5 py-4 sm:px-7 sm:py-5">
          <div className="flex min-w-0 items-start gap-3.5">
            <span className="mt-0.5 grid h-10 w-10 shrink-0 place-items-center rounded-full border border-[#93D486]/30 bg-[#93D486]/10 text-[#93D486]">
              <Award className="h-4 w-4" />
            </span>
            <div className="min-w-0">
              <p className="font-mono text-[9.5px] font-medium uppercase tracking-[0.2em] text-[#93D486]">
                Sertifikat {String(currentIndex + 1).padStart(2, "0")} /{" "}
                {String(total).padStart(2, "0")} · {certificate.category}
              </p>
              <h3
                id="certificate-modal-title"
                className="mt-1.5 font-display text-[1.55rem] leading-[1.05] tracking-tight sm:text-[2rem]"
              >
                {certificate.title}
              </h3>
              <p className="mt-1.5 text-xs font-medium text-white/55">
                {certificate.issuer} · {certificate.date}
              </p>
            </div>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Tutup pratinjau sertifikat"
            className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-white/15 text-[#EBF3DF] transition duration-300 hover:border-[#93D486] hover:bg-[#93D486] hover:text-[#17261D]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Gambar sertifikat */}
        <div
          className="flex min-h-0 flex-1 items-center justify-center overflow-y-auto bg-[#0F1B13] p-4 sm:p-7"
          data-lenis-prevent
        >
          <img
            key={certificate.id}
            src={certImageUrl(certificate.image)}
            alt={certificate.title}
            className="max-h-[55vh] w-auto max-w-full rounded-lg border border-white/15 bg-white object-contain shadow-[0_25px_60px_-20px_rgba(0,0,0,0.85)]"
          />
        </div>

        {/* Navigasi bawah */}
        <div className="flex items-center justify-between gap-3 border-t border-white/10 bg-[#14231A] px-4 py-3.5 sm:px-7 sm:py-4">
          <button
            type="button"
            onClick={goPrevious}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-4 py-2 text-xs font-medium text-[#EBF3DF] transition duration-300 hover:border-[#93D486] hover:text-[#93D486]"
          >
            <ChevronLeft className="h-3.5 w-3.5" />
            Sebelumnya
          </button>

          <span className="hidden font-mono text-[9.5px] uppercase tracking-[0.18em] text-white/40 sm:inline">
            Gunakan ← / → untuk berpindah · ESC untuk menutup
          </span>
          <span className="font-mono text-[10px] text-white/50 sm:hidden">
            {String(currentIndex + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
          </span>

          <button
            type="button"
            onClick={goNext}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-4 py-2 text-xs font-medium text-[#EBF3DF] transition duration-300 hover:border-[#93D486] hover:text-[#93D486]"
          >
            Berikutnya
            <ChevronRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
