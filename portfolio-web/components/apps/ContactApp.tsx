"use client";

import { useState } from "react";
import { profile } from "@/lib/data/profile";

export default function ContactApp() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="space-y-4">
      <div className="inset-card p-4">
        <p className="mono-label">CONTACT.MSG // DIRECT CHANNELS</p>
        <h3 className="mt-2 text-lg font-bold text-[#EAF4F1]">Get in touch with {profile.shortName}</h3>
        <p className="mt-1.5 text-sm leading-6 text-[#B7D1CC]">
          Open to full-stack engineering, systems/IT support roles, and practical web or mobile
          collaborations.
        </p>

        <div className="mt-4 flex flex-wrap gap-2.5">
          <a className="xp-btn xp-btn-primary" href={`mailto:${profile.email}`}>
            Send Email
          </a>
          <button type="button" className="xp-btn" onClick={handleCopyEmail}>
            {copied ? "Email Copied ✓" : "Copy Email"}
          </button>
          <a className="xp-btn" href={profile.resumePath} download>
            Download CV
          </a>
        </div>
      </div>

      <div className="inset-card divide-y divide-[#A8DDE0]/15">
        <a
          href={`mailto:${profile.email}`}
          className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 text-sm hover:bg-[#073B3A]"
        >
          <div>
            <p className="font-mono text-xs uppercase tracking-wider text-[#E5B83F]">Email</p>
            <p className="mt-0.5 text-[#EAF4F1]">{profile.email}</p>
          </div>
          <span className="font-mono text-xs text-[#A8DDE0]">mailto ↗</span>
        </a>

        <a
          href={profile.github}
          target="_blank"
          rel="noreferrer"
          className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 text-sm hover:bg-[#073B3A]"
        >
          <div>
            <p className="font-mono text-xs uppercase tracking-wider text-[#E5B83F]">GitHub</p>
            <p className="mt-0.5 text-[#EAF4F1]">github.com/{profile.githubHandle}</p>
          </div>
          <span className="font-mono text-xs text-[#A8DDE0]">Open ↗</span>
        </a>

        <a
          href={profile.linkedin}
          target="_blank"
          rel="noreferrer"
          className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 text-sm hover:bg-[#073B3A]"
        >
          <div>
            <p className="font-mono text-xs uppercase tracking-wider text-[#E5B83F]">LinkedIn</p>
            <p className="mt-0.5 text-[#EAF4F1]">linkedin.com/in/rafly-enggar-tiarso</p>
          </div>
          <span className="font-mono text-xs text-[#A8DDE0]">Open ↗</span>
        </a>

        <a
          href={profile.resumePath}
          download
          className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 text-sm hover:bg-[#073B3A]"
        >
          <div>
            <p className="font-mono text-xs uppercase tracking-wider text-[#E5B83F]">Resume PDF</p>
            <p className="mt-0.5 text-[#EAF4F1]">Rafly Enggar Tiarso — CV</p>
          </div>
          <span className="font-mono text-xs text-[#35C98A]">Download ↓</span>
        </a>
      </div>
    </div>
  );
}
