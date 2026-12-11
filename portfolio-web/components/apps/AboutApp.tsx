"use client";

import { profile } from "@/lib/data/profile";
import { AppIcon } from "@/components/icons/PixelIcons";
import type { AppId } from "@/lib/data/apps";

type AboutAppProps = {
  onOpenApp?: (appId: AppId) => void;
};

export default function AboutApp({ onOpenApp }: AboutAppProps) {
  return (
    <div className="space-y-4">
      <div className="inset-card grid gap-5 p-4 sm:grid-cols-[auto_1fr] sm:items-center">
        <div className="flex flex-col items-center justify-center rounded border border-[#A8DDE0]/35 bg-[#073B3A] p-4 text-center">
          <AppIcon name="about" size={60} />
          <span className="mt-2 font-mono text-[11px] uppercase tracking-widest text-[#35C98A]">
            ● {profile.availability}
          </span>
        </div>

        <div>
          <p className="mono-label">USER PROFILE // ABOUT.EXE</p>
          <h3 className="hero-name mt-2 text-lg text-[#EAF4F1] sm:text-xl">{profile.name}</h3>
          <p className="mt-1.5 text-sm font-semibold text-[#E5B83F]">{profile.title}</p>
          <p className="mt-3 text-sm leading-6 text-[#EAF4F1]">{profile.shortBio}</p>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="inset-card p-4">
          <h4 className="mono-label">SYSTEM METADATA</h4>
          <dl className="mt-3 space-y-2.5 text-sm">
            <div className="flex flex-col gap-0.5 border-b border-[#A8DDE0]/15 pb-2">
              <dt className="font-mono text-xs uppercase tracking-wider text-[#B7D1CC]">Education</dt>
              <dd className="text-[#EAF4F1]">{profile.education}</dd>
            </div>
            <div className="flex flex-col gap-0.5 border-b border-[#A8DDE0]/15 pb-2">
              <dt className="font-mono text-xs uppercase tracking-wider text-[#B7D1CC]">Focus</dt>
              <dd className="text-[#EAF4F1]">{profile.focus}</dd>
            </div>
            <div className="flex flex-col gap-0.5">
              <dt className="font-mono text-xs uppercase tracking-wider text-[#B7D1CC]">Location</dt>
              <dd className="text-[#EAF4F1]">{profile.location}</dd>
            </div>
          </dl>
        </div>

        <div className="inset-card p-4">
          <h4 className="mono-label">WORKING APPROACH</h4>
          <p className="mt-3 text-sm leading-6 text-[#B7D1CC]">{profile.approach}</p>
          <ul className="mt-3 space-y-1.5 text-sm text-[#EAF4F1]">
            {profile.coreStrengths.map((strength) => (
              <li key={strength} className="check-item">
                {strength}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {onOpenApp && (
        <div className="flex flex-wrap gap-2.5 pt-1">
          <button
            type="button"
            className="xp-btn xp-btn-primary"
            onClick={() => onOpenApp("projects")}
          >
            View Projects
          </button>
          <button type="button" className="xp-btn" onClick={() => onOpenApp("resume")}>
            Open Resume
          </button>
          <button type="button" className="xp-btn" onClick={() => onOpenApp("contact")}>
            Contact Info
          </button>
        </div>
      )}
    </div>
  );
}
