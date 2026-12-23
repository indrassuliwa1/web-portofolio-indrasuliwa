import React from "react";
import { GithubIcon, LinkedinIcon } from "../ui/Icons";
import { Mail } from "lucide-react";
import { PERSONAL_INFO } from "../../utils/sectionData";

const year = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="border-t border-white/10 px-5 py-10 sm:px-8">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 text-xs text-neutral-600 sm:flex-row sm:items-center sm:justify-between">
        <p>© {year} Indra Suliwa. Seluruh hak dilindungi.</p>

        <div className="flex items-center gap-5">
          <a href={PERSONAL_INFO.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="hover:text-white">
            <GithubIcon className="w-4 h-4" />
          </a>
          <a href={PERSONAL_INFO.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="hover:text-white">
            <LinkedinIcon className="w-4 h-4" />
          </a>
          <a href={`mailto:${PERSONAL_INFO.email}`} aria-label="Email" className="hover:text-white">
            <Mail className="w-4 h-4" />
          </a>
        </div>

        <p>Bandung, Indonesia</p>
      </div>
    </footer>
  );
}
