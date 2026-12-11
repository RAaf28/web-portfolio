"use client";

import { profile } from "@/lib/data/profile";

export default function ResumeApp() {
  return (
    <div className="flex h-full flex-col gap-3">
      <div className="inset-card flex flex-wrap items-center justify-between gap-3 px-4 py-3">
        <div>
          <p className="mono-label">RESUME.PDF</p>
          <p className="mt-0.5 text-xs text-[#B7D1CC]">{profile.name} — Curriculum Vitae</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <a
            href={profile.resumePath}
            target="_blank"
            rel="noreferrer"
            className="xp-btn text-xs"
          >
            Open in New Tab ↗
          </a>
          <a href={profile.resumePath} download className="xp-btn xp-btn-primary text-xs">
            Download PDF ↓
          </a>
        </div>
      </div>

      <div className="inset-card relative min-h-[360px] flex-1 overflow-hidden bg-[#041817]">
        <object
          data={`${profile.resumePath}#view=FitH`}
          type="application/pdf"
          className="hidden h-full min-h-[420px] w-full md:block"
          aria-label="Rafly Enggar Tiarso Resume PDF preview"
        >
          <div className="flex h-full flex-col items-center justify-center p-6 text-center">
            <p className="text-sm text-[#EAF4F1]">
              Inline PDF preview is not supported in this browser.
            </p>
            <a href={profile.resumePath} download className="xp-btn xp-btn-primary mt-4">
              Download Resume PDF
            </a>
          </div>
        </object>

        <div className="flex h-full flex-col items-center justify-center p-6 text-center md:hidden">
          <p className="mono-label">MOBILE PDF VIEW</p>
          <p className="mt-2 max-w-xs text-sm text-[#B7D1CC]">
            Open or download the CV directly for smooth native PDF reading on mobile screens.
          </p>
          <div className="mt-4 flex flex-wrap justify-center gap-2.5">
            <a
              href={profile.resumePath}
              target="_blank"
              rel="noreferrer"
              className="xp-btn xp-btn-primary"
            >
              Open PDF ↗
            </a>
            <a href={profile.resumePath} download className="xp-btn">
              Download ↓
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
