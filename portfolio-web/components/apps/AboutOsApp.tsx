"use client";

import { RaflyOsLogo } from "@/components/icons/PixelIcons";
import { profile } from "@/lib/data/profile";

export default function AboutOsApp() {
  return (
    <div className="space-y-4">
      <div className="inset-card flex items-center gap-4 p-4">
        <RaflyOsLogo size={48} className="shrink-0" />
        <div>
          <h3 className="hero-name text-base text-[#EAF4F1]">RAFLY OS v2.0</h3>
          <p className="mt-1 text-xs text-[#B7D1CC]">
            Personal Portfolio Environment • Built with Next.js & TypeScript
          </p>
        </div>
      </div>

      <div className="inset-card p-4 text-sm leading-6 text-[#B7D1CC]">
        <p>
          Designed as an approachable desktop workspace for exploring{" "}
          <strong className="text-[#EAF4F1]">{profile.name}</strong>&apos;s projects, engineering
          experience, skills, and CV.
        </p>
        <dl className="mt-3 space-y-1.5 border-t border-[#A8DDE0]/15 pt-3 font-mono text-xs">
          <div className="flex justify-between gap-2">
            <dt className="text-[#B7D1CC]">Shortcuts</dt>
            <dd className="text-[#E5B83F]">Ctrl+K (Search), Alt+Tab (Cycle), Esc (Close)</dd>
          </div>
          <div className="flex justify-between gap-2">
            <dt className="text-[#B7D1CC]">Location</dt>
            <dd className="text-[#EAF4F1]">{profile.location}</dd>
          </div>
        </dl>
      </div>
    </div>
  );
}
