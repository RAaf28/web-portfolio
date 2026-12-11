"use client";

import { experience } from "@/lib/data/experience";

export default function ExperienceApp() {
  return (
    <div className="space-y-4">
      <div className="inset-card flex flex-wrap items-center justify-between gap-2 px-3.5 py-2.5">
        <span className="mono-label">EXPERIENCE.LOG // WORK HISTORY</span>
        <span className="font-mono text-xs text-[#35C98A]">
          {experience.length} verified records
        </span>
      </div>

      <div className="space-y-3.5">
        {experience.map((entry) => (
          <article key={entry.id} className="inset-card p-4">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#A8DDE0]/15 pb-3">
              <div>
                <h3 className="text-base font-bold text-[#EAF4F1]">{entry.role}</h3>
                <p className="font-mono text-xs uppercase tracking-wider text-[#A8DDE0]">
                  {entry.organization}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <span className="rounded border border-[#35C98A]/50 bg-[#35C98A]/10 px-2 py-0.5 font-mono text-[11px] text-[#35C98A]">
                  {entry.statusTag}
                </span>
                <span className="font-mono text-xs text-[#E5B83F]">{entry.period}</span>
              </div>
            </div>

            <ul className="mt-3 space-y-2 text-sm leading-6 text-[#B7D1CC]">
              {entry.details.map((detail) => (
                <li key={detail} className="check-item">
                  {detail}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </div>
  );
}
