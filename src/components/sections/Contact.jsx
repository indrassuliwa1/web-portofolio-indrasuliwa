import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import SectionWrapper from "./SectionWrapper";
import { GithubIcon, LinkedinIcon } from "../ui/Icons";
import { PERSONAL_INFO } from "../../utils/sectionData";

const whatsappUrl = `https://wa.me/${PERSONAL_INFO.phoneRaw}?text=Halo%20Indra%20Suliwa,%20saya%20tertarik%20dengan%20portofolio%20Anda.`;

const channels = [
  ["Email", PERSONAL_INFO.email, `mailto:${PERSONAL_INFO.email}`],
  ["LinkedIn", "linkedin.com/in/indrasuliwa", PERSONAL_INFO.linkedin],
  ["GitHub", "github.com/indrassuliwa1", PERSONAL_INFO.github],
  ["WhatsApp", PERSONAL_INFO.phone, whatsappUrl],
];

export default function Contact() {
  return (
    <SectionWrapper
      id="contact"
      index="05"
      eyebrow="Kontak"
      title="Mari berdiskusi"
      subtitle="Terbuka untuk peluang kerja, kolaborasi proyek, dan pertukaran ide seputar pengembangan web."
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="grid gap-12 md:grid-cols-12"
      >
        <div className="md:col-span-7">
          <p className="max-w-lg text-lg leading-8 text-neutral-300">
            Jika Anda mencari pengembang yang teliti, komunikatif, dan berfokus pada kualitas,
            saya dengan senang hati akan mendengar tentang proyek Anda.
          </p>
          <a
            href={`mailto:${PERSONAL_INFO.email}`}
            className="group mt-8 inline-flex items-center gap-2 border-b border-white/30 pb-1 font-heading text-xl font-medium text-white hover:border-white sm:text-2xl"
          >
            {PERSONAL_INFO.email}
            <ArrowUpRight className="w-5 h-5" />
          </a>
        </div>

        <div className="md:col-span-5">
          <dl className="border-t border-white/10">
            {channels.map(([label, value, href]) => (
              <a
                key={label}
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel="noreferrer"
                className="group flex items-center justify-between gap-4 border-b border-white/10 py-4"
              >
                <dt className="flex items-center gap-2 text-xs uppercase tracking-widest text-neutral-600">
                  {label === "GitHub" && <GithubIcon className="w-3.5 h-3.5" />}
                  {label === "LinkedIn" && <LinkedinIcon className="w-3.5 h-3.5" />}
                  {label}
                </dt>
                <dd className="truncate text-right text-sm text-neutral-300 group-hover:text-white">
                  {value}
                </dd>
              </a>
            ))}
          </dl>
        </div>
      </motion.div>
    </SectionWrapper>
  );
}
