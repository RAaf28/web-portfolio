"use client";

import { skillGroups } from "@/lib/data/skills";

export default function SkillsApp() {
  return (
    <div className="space-y-4">
      <div className="inset-card flex flex-wrap items-center justify-between gap-2 px-3.5 py-2.5 text-xs">
        <span className="mono-label">SKILLS.EXE // TECHNICAL STACK</span>
        <div className="flex items-center gap-3 font-mono text-[11px]">
          <span className="text-[#35C98A]">● Hands-on</span>
          <span className="text-[#A8DDE0]">○ Familiar</span>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {skillGroups.map((group) => (
          <section key={group.id} className="inset-card p-4" aria-labelledby={`skill-${group.id}`}>
            <h3 id={`skill-${group.id}`} className="mono-label">
              {group.title}
            </h3>
            <p className="mt-1.5 text-xs text-[#B7D1CC]">{group.summary}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {group.items.map((item) => (
                <span
                  key={item.name}
                  className={
                    item.tier === "hands-on"
                      ? "xp-tag border-[#35C98A]/60 bg-[#35C98A]/10 text-[#EAF4F1]"
                      : "xp-tag border-[#A8DDE0]/40 bg-[#073B3A] text-[#B7D1CC]"
                  }
                >
                  <span aria-hidden="true" className="mr-1.5 text-[10px]">
                    {item.tier === "hands-on" ? "●" : "○"}
                  </span>
                  {item.name}
                  <span className="sr-only">({item.tier})</span>
                </span>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
