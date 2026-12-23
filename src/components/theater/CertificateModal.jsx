import React, { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Award, ChevronLeft, ChevronRight, X } from "lucide-react";
import { CERTIFICATES_DATA, certImageUrl } from "../../utils/sectionData";

export default function CertificateModal({ certificate, onClose, onSelectCertificate }) {
  useEffect(() => {
    if (!certificate) return;
    const onKey = (e) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }
      const idx = CERTIFICATES_DATA.findIndex((c) => c.id === certificate.id);
      if (idx === -1) return;
      if (e.key === "ArrowRight") {
        const next = CERTIFICATES_DATA[(idx + 1) % CERTIFICATES_DATA.length];
        onSelectCertificate(next.id);
      } else if (e.key === "ArrowLeft") {
        const prev =
          CERTIFICATES_DATA[(idx - 1 + CERTIFICATES_DATA.length) % CERTIFICATES_DATA.length];
        onSelectCertificate(prev.id);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [certificate, onClose, onSelectCertificate]);

  const currentIdx = certificate
    ? CERTIFICATES_DATA.findIndex((c) => c.id === certificate.id)
    : -1;

  const goPrev = () => {
    if (currentIdx === -1) return;
    const prev =
      CERTIFICATES_DATA[(currentIdx - 1 + CERTIFICATES_DATA.length) % CERTIFICATES_DATA.length];
    onSelectCertificate(prev.id);
  };

  const goNext = () => {
    if (currentIdx === -1) return;
    const next = CERTIFICATES_DATA[(currentIdx + 1) % CERTIFICATES_DATA.length];
    onSelectCertificate(next.id);
  };

  return (
    <AnimatePresence>
      {certificate && (
        <motion.div
          data-modal-root="true"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#141A2A]/75 p-4 backdrop-blur-md sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-3xl overflow-hidden rounded-2xl border-2 border-[#4A3425]/40 bg-[#FAF5EC] text-[#1A110B] shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-[#4A3425]/15 px-5 py-4 sm:px-7">
              <div className="flex items-start gap-3">
                <div className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#B5893E]/15 text-[#8A6220]">
                  <Award className="h-4 w-4" />
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#8A6220]">
                    <span>
                      Laurel {String(currentIdx + 1).padStart(2, "0")} /{" "}
                      {String(CERTIFICATES_DATA.length).padStart(2, "0")}
                    </span>
                    <span>·</span>
                    <span>{certificate.category}</span>
                  </div>
                  <h3 className="mt-1 font-serif text-2xl font-bold leading-snug text-[#1A110B] sm:text-3xl">
                    {certificate.title}
                  </h3>
                  <p className="mt-0.5 text-xs font-semibold text-[#5C4435]">
                    {certificate.issuer} · {certificate.date}
                  </p>
                </div>
              </div>

              <button
                onClick={onClose}
                aria-label="Tutup sertifikat"
                className="cursor-pointer rounded-full border border-[#4A3425]/30 p-2 text-[#241912] transition hover:bg-[#241912] hover:text-[#FAF5EC]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Certificate Image Preview */}
            <div className="relative flex max-h-[62vh] items-center justify-center bg-[#EFE7DA] p-4 sm:p-6">
              <img
                src={certImageUrl(certificate.image)}
                alt={certificate.title}
                className="max-h-[54vh] w-auto rounded-lg border border-[#4A3425]/25 object-contain shadow-lg"
              />
            </div>

            {/* Footer Prev/Next Navigation */}
            <div className="flex items-center justify-between border-t border-[#4A3425]/15 bg-[#F4ECE0] px-5 py-3 sm:px-7">
              <button
                onClick={goPrev}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#4A3425]/30 bg-[#FAF5EC] px-4 py-1.5 text-xs font-semibold text-[#1A110B] transition hover:bg-[#241912] hover:text-[#FAF5EC]"
              >
                <ChevronLeft className="h-3.5 w-3.5" />
                Sebelumnya
              </button>

              <span className="hidden font-mono text-[11px] font-medium text-[#6B5344] sm:inline">
                Gunakan tombol ← / → atau ESC
              </span>

              <button
                onClick={goNext}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#4A3425]/30 bg-[#FAF5EC] px-4 py-1.5 text-xs font-semibold text-[#1A110B] transition hover:bg-[#241912] hover:text-[#FAF5EC]"
              >
                Berikutnya
                <ChevronRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
