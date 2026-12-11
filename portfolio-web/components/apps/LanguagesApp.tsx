"use client";

import { programmingLanguages, spokenLanguages } from "@/lib/data/languages";

export default function LanguagesApp() {
  return (
    <div className="space-y-4">
      <section className="inset-card p-4" aria-labelledby="prog-langs-heading">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#A8DDE0]/15 pb-2.5">
          <h3 id="prog-langs-heading" className="mono-label">
            PROGRAMMING LANGUAGES
          </h3>
          <span className="font-mono text-xs text-[#B7D1CC]">
            {programmingLanguages.length} languages
          </span>
        </div>

        <ul className="mt-3 divide-y divide-[#A8DDE0]/15">
          {programmingLanguages.map((lang) => (
            <li
              key={lang.name}
              className="flex flex-wrap items-center justify-between gap-2 py-2.5 text-sm"
            >
              <span className="font-semibold text-[#EAF4F1]">{lang.name}</span>
              <span className="text-xs text-[#B7D1CC]">{lang.context}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="inset-card p-4" aria-labelledby="spoken-langs-heading">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#A8DDE0]/15 pb-2.5">
          <h3 id="spoken-langs-heading" className="mono-label">
            SPOKEN LANGUAGES
          </h3>
          <span className="font-mono text-xs text-[#35C98A]">Verified</span>
        </div>

        <ul className="mt-3 space-y-2.5">
          {spokenLanguages.map((lang) => (
            <li
              key={lang.name}
              className="flex items-center justify-between rounded border border-[#A8DDE0]/25 bg-[#073B3A] px-3.5 py-2.5 text-sm"
            >
              <span className="font-semibold text-[#EAF4F1]">{lang.name}</span>
              <span className="rounded border border-[#E5B83F]/60 bg-[#E5B83F]/10 px-2.5 py-0.5 font-mono text-xs text-[#E5B83F]">
                {lang.level}
              </span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
