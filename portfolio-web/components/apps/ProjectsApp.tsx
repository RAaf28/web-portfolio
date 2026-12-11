"use client";

import { useState } from "react";
import Image from "next/image";
import { projects, type ProjectSlug } from "@/lib/data/projects";
import { AppIcon } from "@/components/icons/PixelIcons";

type ProjectsAppProps = {
  onOpenProject: (slug: ProjectSlug) => void;
};

export default function ProjectsApp({ onOpenProject }: ProjectsAppProps) {
  const [selectedSlug, setSelectedSlug] = useState<ProjectSlug>(projects[0].slug);

  const selectedProject = projects.find((p) => p.slug === selectedSlug) ?? projects[0];

  return (
    <div className="space-y-4">
      <div className="inset-card flex flex-wrap items-center justify-between gap-2 px-3.5 py-2.5">
        <div className="flex items-center gap-2 font-mono text-xs text-[#B7D1CC]">
          <span className="text-[#E5B83F]">PATH:</span>
          <span>C:\RAFLY_OS\PROJECTS.DIR</span>
        </div>
        <span className="font-mono text-xs text-[#B7D1CC]">
          {projects.length} featured entries • Double-click or press Enter to open
        </span>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {projects.map((project) => {
          const isSelected = project.slug === selectedSlug;
          return (
            <div
              key={project.slug}
              className={`inset-card flex flex-col justify-between p-3.5 transition-colors ${
                isSelected ? "border-[#E5B83F] bg-[#0B302F]" : "hover:border-[#A8DDE0]/70"
              }`}
              onClick={() => setSelectedSlug(project.slug)}
              onDoubleClick={() => onOpenProject(project.slug)}
            >
              <div>
                <div className="relative aspect-video w-full overflow-hidden border border-[#A8DDE0]/40 bg-[#051B1A]">
                  <Image
                    src={project.images[0].src}
                    alt={project.images[0].alt}
                    fill
                    sizes="(max-width: 768px) 90vw, 240px"
                    className="object-cover"
                  />
                </div>

                <div className="mt-3 flex items-center gap-2">
                  <AppIcon name="project-folder" size={22} className="shrink-0" />
                  <div className="min-w-0">
                    <h3 className="truncate font-bold text-[#EAF4F1]">{project.name}</h3>
                    <p className="truncate font-mono text-[11px] uppercase tracking-wider text-[#E5B83F]">
                      {project.label}
                    </p>
                  </div>
                </div>

                <p className="mt-2.5 text-xs leading-5 text-[#B7D1CC]">{project.purpose}</p>

                <div className="mt-3 flex flex-wrap gap-1.5">
                  {project.stack.slice(0, 4).map((tech) => (
                    <span key={tech} className="xp-tag">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-[#A8DDE0]/15 pt-3">
                <button
                  type="button"
                  className="xp-btn xp-btn-primary flex-1 text-xs"
                  onClick={(e) => {
                    e.stopPropagation();
                    onOpenProject(project.slug);
                  }}
                >
                  Open Details
                </button>
                {project.links.github && (
                  <a
                    href={project.links.github}
                    target="_blank"
                    rel="noreferrer"
                    className="xp-btn text-xs"
                    onClick={(e) => e.stopPropagation()}
                  >
                    GitHub
                  </a>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <div className="inset-card flex flex-wrap items-center justify-between gap-3 px-4 py-3 text-xs text-[#B7D1CC]">
        <div>
          <span className="font-mono text-[#E5B83F]">SELECTED:</span>{" "}
          <strong className="text-[#EAF4F1]">{selectedProject.folderName}</strong> —{" "}
          {selectedProject.role}
        </div>
        <button
          type="button"
          className="xp-btn text-xs"
          onClick={() => onOpenProject(selectedProject.slug)}
        >
          Inspect {selectedProject.name}
        </button>
      </div>
    </div>
  );
}
