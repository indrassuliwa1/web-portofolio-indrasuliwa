import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import SectionWrapper from "./SectionWrapper";

const certificatesData = [
  { id: 1, title: "Cyber Security International", issuer: "International Cybersecurity Institute", date: "2024" },
  { id: 2, title: "Full Stack Web Development & Laravel", issuer: "PT Air Consulting Group", date: "2026" },
  { id: 3, title: "Magang & Studi Independen BISA AI", issuer: "BISA AI", date: "2024" },
  { id: 4, title: "Mentor Web Development", issuer: "ICC 2025", date: "2024" },
  { id: 5, title: "Adaptability and Resilience as Essential Soft Skills", issuer: "Professional Development", date: "2024" },
  { id: 6, title: "Deteksi Topik Dalam Dokumen Menggunakan BERTopic", issuer: "AI & NLP Academy", date: "2024" },
  { id: 7, title: "Digital Privacy in the Modern Age", issuer: "Cybersecurity Academy", date: "2024" },
  { id: 8, title: "Effective Short Video Creation with AI Tools", issuer: "Content Creation Institute", date: "2024" },
  { id: 9, title: "English as a Career Catalyst", issuer: "Language Learning Academy", date: "2024" },
  { id: 10, title: "How UI/UX Impact Your Business", issuer: "Design Excellence Center", date: "2024" },
  { id: 11, title: "Keamanan Online untuk Pemula", issuer: "Cyber Protection Institute", date: "2024" },
  { id: 12, title: "Kolaborasi Beberapa Tools Desain", issuer: "Design Tools Academy", date: "2024" },
];

export default function Certifications() {
  const [showAll, setShowAll] = useState(false);
  const visibleCertificates = showAll ? certificatesData : certificatesData.slice(0, 4);

  return (
    <SectionWrapper
      id="certifications"
      index="04"
      eyebrow="Sertifikasi"
      title="Sertifikasi & pencapaian"
      subtitle="Pembelajaran berkelanjutan melalui program, pelatihan, dan sertifikasi profesional."
    >
      <motion.div layout className="mx-auto max-w-4xl border-y border-white/10">
        <AnimatePresence mode="popLayout">
          {visibleCertificates.map((cert, index) => (
            <motion.div
              key={cert.id}
              layout
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="flex items-start gap-5 border-b border-white/10 py-5 last:border-b-0 sm:gap-8"
            >
              <span className="w-8 shrink-0 pt-0.5 font-mono text-xs text-neutral-600">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div className="flex-1">
                <h3 className="font-heading text-base font-medium leading-snug text-white sm:text-lg">
                  {cert.title}
                </h3>
                <p className="mt-1 text-sm text-neutral-400">{cert.issuer}</p>
              </div>
              <span className="shrink-0 pt-0.5 text-xs text-neutral-600">{cert.date}</span>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      <div className="mt-10 flex justify-center">
        <motion.button
          whileTap={{ scale: 0.98 }}
          onClick={() => setShowAll(!showAll)}
          className="cursor-pointer rounded-lg border border-white/25 px-6 py-2.5 text-sm text-neutral-300 hover:bg-white/10 hover:text-white"
        >
          {showAll ? "Tampilkan Lebih Sedikit" : "Lihat Semua Sertifikasi"}
        </motion.button>
      </div>
    </SectionWrapper>
  );
}
