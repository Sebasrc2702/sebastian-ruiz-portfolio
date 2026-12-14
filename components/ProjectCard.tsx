"use client";

import { ArrowUpRight, ExternalLink, Github } from "lucide-react";
import type { Project, ProjectStatus } from "@/data/projects";
import { ProjectPreview } from "@/components/ProjectPreview";

interface ProjectCardProps {
  project: Project;
  onExplore: (project: Project) => void;
}

const STATUS_STYLES: Record<ProjectStatus, string> = {
  "En producción": "text-[#10B981]",
  Completado: "text-[#3B82F6]",
  "Repositorio público": "text-zinc-400",
};

export function ProjectCard({ project, onExplore }: ProjectCardProps) {
  return (
    <article className="group flex h-full flex-col rounded-xl border border-zinc-800/90 bg-[#111114] p-5 transition-colors duration-200 hover:border-zinc-700 sm:p-6">
      <button
        type="button"
        onClick={() => onExplore(project)}
        className="block w-full rounded-xl text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6]"
        aria-label={`Ver arquitectura y detalles de ${project.title}`}
      >
        <ProjectPreview project={project} size="card" />
      </button>

      <div className="mt-5 flex items-center justify-between gap-2 text-xs">
        <span className={`font-medium ${STATUS_STYLES[project.status]}`}>
          ● {project.status}
        </span>
        <span className="text-zinc-500">{project.category}</span>
      </div>

      <div className="mt-3 flex-1">
        <h3 className="text-xl font-semibold tracking-tight text-zinc-50">
          {project.title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-zinc-400">
          {project.summary}
        </p>
      </div>

      <div className="mt-5 flex flex-wrap gap-1.5">
        {project.stack.map((tech) => (
          <span
            key={tech}
            className="rounded-md bg-zinc-900 px-2.5 py-1 font-mono text-xs text-zinc-300"
          >
            {tech}
          </span>
        ))}
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-zinc-800/80 pt-5">
        <button
          type="button"
          onClick={() => onExplore(project)}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#3B82F6] transition-colors hover:text-blue-400 focus:outline-none"
        >
          Explorar arquitectura
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </button>

        <div className="flex items-center gap-3 text-xs font-medium text-zinc-400">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-zinc-100"
            >
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              Demo
            </a>
          )}
          {project.repoUrl && (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-zinc-100"
            >
              <Github className="h-3.5 w-3.5" aria-hidden="true" />
              GitHub
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
