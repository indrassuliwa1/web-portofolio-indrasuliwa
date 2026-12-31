import React from "react";
import { ArrowUpRight, Award, MousePointerClick } from "lucide-react";
import { CERTIFICATES_DATA } from "../../utils/sectionData";
import { useSpotlightArea } from "../../hooks/interactions";
import ContourField from "./Contours";
import SectionMarker from "./SectionMarker";
import { Stars } from "./Decor";
import CertificateCard from "./CertificateCard";

// Sertifikat pilihan yang ditampilkan di halaman utama (sisanya ada di galeri lengkap).
const FEATURED_CERTIFICATE_IDS = [1, 2, 3, 4, 7, 10];

export default function Certificates({ onSelectCertificate, onOpenGallery }) {
  const spotlightRef = useSpotlightArea();
  const featured = FEATURED_CERTIFICATE_IDS.map((id) =>
    CERTIFICATES_DATA.find((cert) => cert.id === id)
  ).filter(Boolean);
  const total = CERTIFICATES_DATA.length;

  return (
    <section
      id="sertifikasi"
      aria-labelledby="sertifikasi-title"
      className="relative overflow-hidden bg-[#1D3626] py-20 text-[#EBF3DF] sm:py-32 lg:py-36"
    >
      <SectionMarker number="06" label="Sertifikasi" />

      {/* Latar senja: gradien dan bintang */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 70% 55% at 12% 0%, rgba(69,122,76,0.34), transparent 62%), radial-gradient(ellipse 55% 50% at 92% 30%, rgba(147,212,134,0.2), transparent 64%), linear-gradient(180deg, #1D3626 0%, #182C1F 58%, #12211A 100%)",
        }}
        aria-hidden="true"
      />
      <ContourField
        parallax="0.18"
        rings={8}
        seed={31}
        className="absolute -left-32 top-20 h-[28rem] w-[28rem] text-[#93D486] opacity-[0.13] sm:h-[36rem] sm:w-[36rem]"
      />
      <Stars count={24} seed={5} className="opacity-60" />

      <div className="section-pad relative z-10 mx-auto w-full max-w-[1320px]">
        {/* Header */}
        <div data-reveal className="max-w-3xl">
          <div className="mt-4 flex flex-wrap items-end justify-between gap-4 sm:mt-5 sm:gap-5">
            <h2
              id="sertifikasi-title"
              className="font-display text-[clamp(2.55rem,5.8vw,5.2rem)] leading-[0.95] tracking-[-0.025em]"
            >
              Bukti dari setiap proses belajar.
            </h2>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#93D486]/30 bg-[#93D486]/10 px-3.5 py-1.5 font-mono text-[9.5px] font-medium uppercase tracking-[0.14em] text-[#BEE6B0] sm:px-4 sm:py-2 sm:text-[10px] sm:tracking-[0.16em]">
              <Award className="h-3.5 w-3.5" />
              {String(total).padStart(2, "0")} Sertifikat
            </span>
          </div>
          <p className="mt-4 max-w-xl text-[13.5px] leading-6 text-[#D8E8CC]/70 sm:mt-5 sm:text-sm sm:leading-7">
            Beberapa sertifikat pilihan dari pelatihan profesional, keamanan siber, AI, hingga
            desain produk. Klik kartu untuk membacanya lebih dekat.
          </p>
        </div>

        {/* Sertifikat pilihan */}
        <div ref={spotlightRef} className="mt-8 grid grid-cols-1 gap-4 sm:mt-12 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
          {featured.map((cert, index) => (
            <div
              key={cert.id}
              data-reveal
              data-reveal-delay={String((index % 3) * 0.07)}
              className={`h-full ${index >= 4 ? "hidden sm:block" : ""}`}
            >
              <CertificateCard cert={cert} onSelect={onSelectCertificate} />
            </div>
          ))}
        </div>

        {/* Ajakan membuka koleksi lengkap */}
        <div
          data-reveal
          className="mt-7 flex flex-col items-stretch justify-between gap-4 rounded-[1.6rem] border border-white/10 bg-white/[0.045] p-5 backdrop-blur-sm sm:mt-8 sm:flex-row sm:items-center sm:gap-5 sm:p-6"
        >
          <div>
            <p className="inline-flex items-center gap-2 font-mono text-[9.5px] font-medium uppercase tracking-[0.2em] text-[#93D486]">
              <MousePointerClick className="h-3.5 w-3.5" />
              Koleksi terkurasi
            </p>
            <p className="mt-2 text-[13px] leading-6 text-[#D8E8CC]/75 sm:text-sm">
              <span className="sm:hidden">
                Menampilkan 4 sertifikat pilihan dari total {total} sertifikat.
              </span>
              <span className="hidden sm:inline">
                Menampilkan {featured.length} sertifikat pilihan dari total {total} sertifikat.
              </span>
              <span className="hidden sm:inline"> Klik kartu untuk memperbesar.</span>
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenGallery}
            className="group inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[#93D486] px-5 py-3 text-xs font-semibold text-[#182C1F] shadow-[0_16px_35px_-18px_rgba(147,212,134,0.8)] transition duration-300 hover:bg-[#B9E4AB]"
          >
            Lihat Semua Sertifikat ({total})
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>
        </div>
      </div>
    </section>
  );
}
