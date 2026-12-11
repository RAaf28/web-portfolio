"use client";

import { useState } from "react";
import Image from "next/image";
import { getProjectBySlug, type ProjectSlug } from "@/lib/data/projects";

type ProjectDetailAppProps = {
  slug: ProjectSlug;
  onBackToDirectory?: () => void;
};

export default function ProjectDetailApp({ slug, onBackToDirectory }: ProjectDetailAppProps) {
  const project = getProjectBySlug(slug);
  const [activeImageIdx, setActiveImageIdx] = useState(0);

  if (!project) {
    return (
      <div className="inset-card p-4 text-sm text-[#EAF4F1]">
        Project record not found.
      </div>
    );
  }

  const activeImage = project.images[activeImageIdx] ?? project.images[0];

  return (
    <div className="space-y-4">
      <div className="inset-card flex flex-wrap items-start justify-between gap-3 p-4">
        <div>
          <p className="mono-label">
            {project.folderName} {"//"} {project.label}
          </p>
          <h3 className="hero-name mt-2 text-lg text-[#EAF4F1] sm:text-xl">{project.name}</h3>
          <p className="mt-2 text-sm text-[#B7D1CC]">{project.purpose}</p>
        </div>

        <div className="flex flex-wrap gap-2">
          {project.links.github && (
            <a
              href={project.links.github}
              target="_blank"
              rel="noreferrer"
              className="xp-btn xp-btn-primary text-xs"
            >
              GitHub Repo ↗
            </a>
          )}
          {project.links.caseStudy && (
            <a
              href={project.links.caseStudy}
              target="_blank"
              rel="noreferrer"
              className="xp-btn text-xs"
            >
              Case Study ↗
            </a>
          )}
          {onBackToDirectory && (
            <button type="button" className="xp-btn text-xs" onClick={onBackToDirectory}>
              All Projects
            </button>
          )}
        </div>
      </div>

      <div className="inset-card p-3.5">
        <div className="relative aspect-video w-full overflow-hidden border border-[#A8DDE0]/45 bg-[#041817]">
          <Image
            src={activeImage.src}
            alt={activeImage.alt}
            fill
            sizes="(max-width: 768px) 95vw, 720px"
            className="object-contain"
          />
          <span className="absolute bottom-2.5 left-2.5 rounded border border-[#A8DDE0]/50 bg-[#102B82]/90 px-2.5 py-1 font-mono text-[11px] uppercase tracking-wider text-[#EAF4F1]">
            {activeImage.caption}
          </span>
        </div>

        {project.images.length > 1 && (
          <div
            className="mt-3 grid grid-cols-3 gap-2.5"
            role="tablist"
            aria-label={`${project.name} screenshots`}
          >
            {project.images.map((image, idx) => {
              const selected = idx === activeImageIdx;
              return (
                <button
                  key={image.src}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveImageIdx(idx)}
                  className={`relative aspect-video overflow-hidden border-2 bg-[#041817] text-left transition-colors ${
                    selected
                      ? "border-[#E5B83F]"
                      : "border-[#A8DDE0]/30 opacity-80 hover:opacity-100"
                  }`}
                >
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    sizes="(max-width: 768px) 30vw, 220px"
                    className="object-cover"
                  />
                  <span className="sr-only">{image.caption}</span>
                </button>
              );
            })}
          </div>
        )}
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="inset-card p-4">
          <h4 className="mono-label">PRODUCT & ROLE</h4>
          <p className="mt-2.5 text-sm leading-6 text-[#EAF4F1]">{project.description}</p>
          <p className="mt-3 font-mono text-xs text-[#E5B83F]">
            Role: <span className="text-[#EAF4F1]">{project.role}</span>
          </p>
        </div>

        <div className="inset-card p-4">
          <h4 className="mono-label">KEY IMPLEMENTATIONS</h4>
          <ul className="mt-2.5 space-y-2 text-sm text-[#B7D1CC]">
            {project.highlights.map((item) => (
              <li key={item} className="check-item">
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="inset-card p-4">
        <h4 className="mono-label">TECHNOLOGY STACK</h4>
        <div className="mt-3 flex flex-wrap gap-2">
          {project.stack.map((tech) => (
            <span key={tech} className="xp-tag">
              {tech}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
