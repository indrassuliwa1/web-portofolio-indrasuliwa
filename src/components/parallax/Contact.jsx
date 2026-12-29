import React, { useEffect, useRef, useState } from "react";
import {
  ArrowUp,
  ArrowUpRight,
  Check,
  Copy,
  Mail,
  MapPin,
  MessageCircle,
  Sparkles,
} from "lucide-react";
import { PERSONAL_INFO } from "../../utils/sectionData";
import { GithubIcon, LinkedinIcon } from "../ui/Icons";
import { OrbitDisc, Stars } from "./Decor";

const CURRENT_YEAR = new Date().getFullYear();

export default function Contact({ onNavigate }) {
  const [copied, setCopied] = useState(false);
  const copyTimerRef = useRef(null);

  useEffect(
    () => () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    },
    []
  );

  const whatsappUrl = `https://wa.me/${PERSONAL_INFO.phoneRaw}?text=${encodeURIComponent(
    "Halo Indra Suliwa, saya tertarik berdiskusi setelah melihat portofolio Anda."
  )}`;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL_INFO.email);
      setCopied(true);
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
      copyTimerRef.current = setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${PERSONAL_INFO.email}`;
    }
  };

  const contactRows = [
    {
      icon: Mail,
      label: "Email",
      value: PERSONAL_INFO.email,
      href: `mailto:${PERSONAL_INFO.email}`,
    },
    {
      icon: MessageCircle,
      label: "Telepon / WhatsApp",
      value: PERSONAL_INFO.phone,
      href: whatsappUrl,
    },
    {
      icon: MapPin,
      label: "Lokasi",
      value: PERSONAL_INFO.location,
      href: null,
    },
  ];

  return (
    <section
      id="kontak"
      aria-labelledby="kontak-title"
      className="relative overflow-hidden pb-8 pt-20 text-[#F7F1E7] sm:pt-32 lg:pt-36"
      style={{
        background:
          "radial-gradient(ellipse 65% 48% at 84% 22%, rgba(232,180,90,0.16), transparent 62%), radial-gradient(ellipse 55% 45% at 8% 8%, rgba(214,90,58,0.2), transparent 62%), linear-gradient(180deg, #140D18 0%, #0C1220 26%, #080B14 100%)",
      }}
    >
      {/* Bintang berlapis */}
      <div data-parallax="0.08" className="pointer-events-none absolute inset-0" aria-hidden="true">
        <Stars count={44} seed={11} />
      </div>
      <div
        data-parallax="-0.06"
        className="pointer-events-none absolute inset-0 opacity-60"
        aria-hidden="true"
      >
        <Stars count={22} seed={29} />
      </div>

      {/* Planet senja di sudut kanan bawah */}
      <div
        data-parallax="0.14"
        className="pointer-events-none absolute -bottom-32 -right-28 w-[92vw] max-w-[520px] opacity-50 sm:-bottom-56 sm:-right-40 sm:w-[86vw] sm:max-w-[760px] sm:opacity-70"
        aria-hidden="true"
      >
        <OrbitDisc tone="planet" className="w-full" />
      </div>

      {/* Garis bintang jatuh tipis */}
      <div
        className="animate-shoot pointer-events-none absolute left-[56%] top-[15%] hidden h-px w-36 bg-gradient-to-r from-transparent via-[#F7E7C4] to-transparent sm:block"
        aria-hidden="true"
      />

      <div className="section-pad relative z-10 mx-auto w-full max-w-[1280px]">
        <div className="grid grid-cols-12 gap-y-10 lg:gap-x-14">
          {/* Kolom kiri: ajakan utama */}
          <div className="col-span-12 lg:col-span-7">
            <div data-reveal>
              <p className="eyebrow flex items-center gap-3 text-[#E8B45A]">
                <span className="h-px w-8 bg-[#E8B45A]/60" />
                06 — Kontak
              </p>
              <h2
                id="kontak-title"
                className="mt-4 font-display text-[clamp(2.75rem,7.2vw,7.1rem)] leading-[0.9] tracking-[-0.03em] sm:mt-5"
              >
                Mari menulis
                <br />
                <span className="italic text-[#E8B45A]">babak berikutnya.</span>
              </h2>
            </div>

            <p
              data-reveal
              data-reveal-delay="0.08"
              className="mt-5 max-w-xl text-[13.5px] leading-6 text-[#E1D6DD]/75 sm:mt-7 sm:text-[15.5px] sm:leading-8"
            >
              Terbuka untuk peluang kerja Full Stack / Software Engineer, kolaborasi proyek
              kreatif, maupun diskusi santai seputar pengembangan aplikasi web. Kalau ada ide
              yang ingin diwujudkan, kabari saja.
            </p>

            <div
              data-reveal
              data-reveal-delay="0.14"
              className="mt-6 grid grid-cols-2 gap-3 sm:mt-8 sm:flex sm:flex-wrap sm:items-center"
            >
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-[#F7F1E7] px-4 py-3.5 text-xs font-semibold text-[#17130F] shadow-[0_20px_40px_-20px_rgba(247,241,231,0.5)] transition duration-300 hover:bg-white sm:px-6"
              >
                <Mail className="h-4 w-4 text-[#C9502F]" />
                Kirim Email
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/[0.04] px-4 py-3.5 text-xs font-semibold text-[#F7F1E7] backdrop-blur-sm transition duration-300 hover:border-[#E8B45A]/70 hover:text-[#F2D194] sm:px-5"
              >
                {copied ? (
                  <Check className="h-4 w-4 text-[#A7D46F]" />
                ) : (
                  <Copy className="h-3.5 w-3.5" />
                )}
                {copied ? "Email Tersalin!" : "Salin Email"}
              </button>
            </div>

            {/* Sosial media */}
            <div
              data-reveal
              data-reveal-delay="0.18"
              className="mt-8 flex flex-col items-start gap-3.5 border-t border-white/10 pt-6 sm:mt-9 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-6 sm:gap-y-4 sm:pt-7"
            >
              <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-white/40 sm:text-[9.5px]">
                Temukan saya di
              </span>
              <div className="flex flex-wrap items-center gap-x-5 gap-y-3 sm:gap-x-6">
                <a
                  href={PERSONAL_INFO.github}
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex items-center gap-2 text-xs font-medium text-[#F7F1E7]/85 transition hover:text-[#E8B45A]"
                >
                  <GithubIcon className="h-4 w-4" />
                  GitHub
                  <ArrowUpRight className="h-3 w-3 opacity-50 transition duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100" />
                </a>
                <a
                  href={PERSONAL_INFO.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex items-center gap-2 text-xs font-medium text-[#F7F1E7]/85 transition hover:text-[#E8B45A]"
                >
                  <LinkedinIcon className="h-4 w-4" />
                  LinkedIn
                  <ArrowUpRight className="h-3 w-3 opacity-50 transition duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100" />
                </a>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex items-center gap-2 text-xs font-medium text-[#F7F1E7]/85 transition hover:text-[#E8B45A]"
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp
                  <ArrowUpRight className="h-3 w-3 opacity-50 transition duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100" />
                </a>
              </div>
            </div>
          </div>

          {/* Kolom kanan: kartu kontak */}
          <div className="col-span-12 lg:col-span-5">
            <div data-parallax="-0.05" className="relative lg:mt-4">
              <div
                data-reveal
                data-reveal-delay="0.1"
                className="relative overflow-hidden rounded-[1.75rem] border border-white/12 bg-white/[0.055] p-5 shadow-[0_35px_80px_-35px_rgba(0,0,0,0.8)] backdrop-blur-md sm:rounded-[2rem] sm:p-8"
              >
                <div
                  className="pointer-events-none absolute -right-16 -top-20 h-56 w-56 rounded-full bg-[#E8B45A]/15 blur-3xl"
                  aria-hidden="true"
                />
                <div className="relative flex items-center justify-between gap-3">
                  <p className="font-mono text-[9.5px] font-medium uppercase tracking-[0.22em] text-[#E8B45A]">
                    Kartu Kontak
                  </p>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#A7D46F]/25 bg-[#A7D46F]/10 px-3 py-1 font-mono text-[9px] font-medium uppercase tracking-[0.14em] text-[#C7E69A]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#A7D46F]" />
                    Tersedia
                  </span>
                </div>

                <p className="relative mt-4 font-display text-[1.85rem] leading-[1.02] tracking-tight text-[#F7F1E7] sm:mt-5 sm:text-[2.2rem]">
                  {PERSONAL_INFO.name}
                </p>
                <p className="relative mt-1 text-[11.5px] font-medium text-white/55 sm:text-xs">
                  {PERSONAL_INFO.role} · {PERSONAL_INFO.location}
                </p>

                <div className="relative mt-5 divide-y divide-white/10 border-y border-white/10 sm:mt-7">
                  {contactRows.map((row) => {
                    const Icon = row.icon;
                    const content = (
                      <>
                        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-white/12 bg-white/[0.05] text-[#E8B45A] sm:h-10 sm:w-10">
                          <Icon className="h-4 w-4" />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block font-mono text-[8.5px] uppercase tracking-[0.16em] text-white/40 sm:text-[9px] sm:tracking-[0.18em]">
                            {row.label}
                          </span>
                          <span className="mt-1 block truncate text-[12.5px] font-medium text-[#F7F1E7] sm:text-[13px]">
                            {row.value}
                          </span>
                        </span>
                        {row.href && (
                          <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-white/35 transition duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#E8B45A]" />
                        )}
                      </>
                    );

                    return row.href ? (
                      <a
                        key={row.label}
                        href={row.href}
                        target={row.href.startsWith("http") ? "_blank" : undefined}
                        rel={row.href.startsWith("http") ? "noreferrer" : undefined}
                        className="group flex items-center gap-3 py-3.5 transition sm:gap-3.5 sm:py-4"
                      >
                        {content}
                      </a>
                    ) : (
                      <div key={row.label} className="flex items-center gap-3 py-3.5 sm:gap-3.5 sm:py-4">
                        {content}
                      </div>
                    );
                  })}
                </div>

                <div className="relative mt-5 flex items-start gap-3 rounded-2xl border border-[#E8B45A]/20 bg-[#E8B45A]/[0.07] p-3.5 sm:mt-6 sm:p-4">
                  <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-[#E8B45A]" />
                  <p className="text-[11.5px] leading-5 text-[#F1E4D2]/80 sm:text-xs sm:leading-6">
                    {PERSONAL_INFO.availability}. Untuk respons tercepat, kirim email atau
                    pesan WhatsApp dengan ringkasan singkat proyek Anda.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="relative mt-14 border-t border-white/10 pt-6 sm:mt-24 sm:pt-7">
          <div className="flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-center">
            <div className="flex items-center gap-2.5">
              <span className="grid h-7 w-7 place-items-center rounded-full bg-[#F7F1E7] font-display text-[1rem] italic leading-none text-[#17130F]">
                I
              </span>
              <p className="font-mono text-[9.5px] uppercase tracking-[0.18em] text-white/55">
                © {CURRENT_YEAR} {PERSONAL_INFO.name}
              </p>
            </div>

            <p className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-white/40">
              React · GSAP · Lenis · CSS — tanpa WebGL
            </p>

            <button
              type="button"
              onClick={() => onNavigate("beranda")}
              className="group inline-flex items-center gap-2 font-mono text-[9.5px] font-medium uppercase tracking-[0.18em] text-white/65 transition hover:text-[#E8B45A]"
            >
              Kembali ke atas
              <span className="grid h-8 w-8 place-items-center rounded-full border border-white/20 transition duration-300 group-hover:-translate-y-0.5 group-hover:border-[#E8B45A]">
                <ArrowUp className="h-3.5 w-3.5" />
              </span>
            </button>
          </div>
        </footer>
      </div>
    </section>
  );
}
