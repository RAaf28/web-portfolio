import { profile } from "@/lib/data/profile";
import { projects } from "@/lib/data/projects";
import { experience } from "@/lib/data/experience";
import { skillGroups } from "@/lib/data/skills";
import { programmingLanguages, spokenLanguages } from "@/lib/data/languages";

/**
 * Semantic HTML fallback rendered inside <noscript> (or accessible static view)
 * so every portfolio section remains readable even if JavaScript is disabled.
 */
export function PortfolioFallback() {
  return (
    <div className="fallback-portfolio">
      <header className="fallback-card">
        <p className="mono-label">RAFLY OS // STATIC ACCESSIBLE MODE</p>
        <h1 className="hero-name mt-2 text-2xl font-bold text-[#EAF4F1]">{profile.name}</h1>
        <p className="mt-2 text-base text-[#B7D1CC]">{profile.title}</p>
        <p className="mt-3 text-sm leading-6 text-[#EAF4F1]">{profile.shortBio}</p>
        <div className="mt-4 flex flex-wrap gap-3">
          <a className="xp-btn xp-btn-primary" href={`mailto:${profile.email}`}>
            Email: {profile.email}
          </a>
          <a className="xp-btn" href={profile.resumePath} download>
            Download CV (PDF)
          </a>
          <a className="xp-btn" href={profile.github} target="_blank" rel="noreferrer">
            GitHub ({profile.githubHandle})
          </a>
          <a className="xp-btn" href={profile.linkedin} target="_blank" rel="noreferrer">
            LinkedIn
          </a>
        </div>
      </header>

      <section className="fallback-card" aria-labelledby="fallback-projects">
        <h2 id="fallback-projects" className="mono-label">
          PROJECTS.DIR
        </h2>
        <div className="mt-4 space-y-5">
          {projects.map((project) => (
            <article key={project.slug} className="inset-card p-4">
              <h3 className="text-lg font-bold text-[#EAF4F1]">
                {project.name} — {project.label}
              </h3>
              <p className="mt-1 text-sm text-[#B7D1CC]">{project.description}</p>
              <p className="mt-2 text-xs text-[#E5B83F]">Stack: {project.stack.join(", ")}</p>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-[#EAF4F1]">
                {project.highlights.map((highlight) => (
                  <li key={highlight}>{highlight}</li>
                ))}
              </ul>
              {project.links.github && (
                <p className="mt-3 text-sm">
                  <a
                    className="underline text-[#E5B83F]"
                    href={project.links.github}
                    target="_blank"
                    rel="noreferrer"
                  >
                    View on GitHub
                  </a>
                </p>
              )}
            </article>
          ))}
        </div>
      </section>

      <section className="fallback-card" aria-labelledby="fallback-experience">
        <h2 id="fallback-experience" className="mono-label">
          EXPERIENCE.LOG
        </h2>
        <div className="mt-4 space-y-4">
          {experience.map((item) => (
            <article key={item.id} className="inset-card p-4">
              <div className="flex flex-wrap justify-between gap-2">
                <h3 className="font-bold text-[#EAF4F1]">
                  {item.role} — {item.organization}
                </h3>
                <span className="text-xs font-mono text-[#E5B83F]">{item.period}</span>
              </div>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-[#B7D1CC]">
                {item.details.map((detail) => (
                  <li key={detail}>{detail}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="fallback-card" aria-labelledby="fallback-skills">
        <h2 id="fallback-skills" className="mono-label">
          SKILLS.EXE & LANGUAGES.EXE
        </h2>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {skillGroups.map((group) => (
            <div key={group.id} className="inset-card p-4">
              <h3 className="font-bold text-[#EAF4F1]">{group.title}</h3>
              <p className="mt-1 text-sm text-[#B7D1CC]">
                {group.items.map((item) => item.name).join(" • ")}
              </p>
            </div>
          ))}
        </div>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <div className="inset-card p-4">
            <h3 className="font-bold text-[#EAF4F1]">Programming Languages</h3>
            <p className="mt-1 text-sm text-[#B7D1CC]">
              {programmingLanguages.map((lang) => lang.name).join(" • ")}
            </p>
          </div>
          <div className="inset-card p-4">
            <h3 className="font-bold text-[#EAF4F1]">Spoken Languages</h3>
            <p className="mt-1 text-sm text-[#B7D1CC]">
              {spokenLanguages.map((lang) => `${lang.name} (${lang.level})`).join(" • ")}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
