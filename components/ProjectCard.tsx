"use client";

import { ArrowUpRight, ExternalLink, Github } from "lucide-react";
import type { Project, ProjectStatus } from "@/data/projects";
import { ProjectPreview } from "@/components/ProjectPreview";

interface ProjectCardProps {
  project: Project;
  onExplore: (project: Project) => void;
}

const STATUS_STYLES: Record<ProjectStatus, string> = {
  "En producción":
    "border-[#10B981]/30 bg-[#10B981]/10 text-[#10B981]",
  Completado:
    "border-[#3B82F6]/30 bg-[#3B82F6]/10 text-blue-300",
  "Repositorio público":
    "border-white/10 bg-white/[0.04] text-zinc-300",
};

export function ProjectCard({ project, onExplore }: ProjectCardProps) {
  return (
    <article className="group flex h-full flex-col rounded-2xl bg-gradient-to-b from-[#141419] to-[#101014] p-5 ring-1 ring-white/[0.08] shadow-xl shadow-black/30 transition-all duration-300 hover:-translate-y-1 hover:ring-[#3B82F6]/45 sm:p-6">
      {/* Vista previa preparada para imagen real */}
      <button
        type="button"
        onClick={() => onExplore(project)}
        className="block w-full rounded-xl text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6]"
        aria-label={`Ver detalles de ${project.title}`}
      >
        <ProjectPreview project={project} size="card" />
      </button>

      {/* Estado y categoría */}
      <div className="mt-5 flex flex-wrap items-center justify-between gap-2">
        <span
          className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium ${STATUS_STYLES[project.status]}`}
        >
          <span className="h-1.5 w-1.5 rounded-full bg-current" />
          {project.status}
        </span>
        <span className="font-mono text-xs text-zinc-500">
          {project.category}
        </span>
      </div>

      {/* Título y descripción */}
      <div className="mt-4 flex-1">
        <h3 className="text-xl font-semibold tracking-tight text-white sm:text-2xl">
          {project.title}
        </h3>
        <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
          {project.summary}
        </p>
      </div>

      {/* Aspectos clave concisos */}
      <div className="mt-5 flex flex-wrap gap-1.5">
        {project.highlights.map((item) => (
          <span
            key={item}
            className="rounded-md border border-white/[0.06] bg-white/[0.03] px-2.5 py-1 text-xs text-zinc-300"
          >
            {item}
          </span>
        ))}
      </div>

      {/* Acciones: Enlace directo al sitio web como protagonista */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.07] pt-5">
        <div className="flex flex-wrap items-center gap-2.5">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#3B82F6] px-4 py-2 text-xs font-medium text-white shadow-sm shadow-[#3B82F6]/25 transition-all hover:bg-blue-500 sm:text-sm"
            >
              <span>Visitar sitio web</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          )}

          <button
            type="button"
            onClick={() => onExplore(project)}
            className="inline-flex items-center gap-1 rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2 text-xs font-medium text-zinc-200 transition-colors hover:border-white/20 hover:bg-white/[0.07] sm:text-sm"
          >
            <span>Ver detalles</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>

        {project.repoUrl && (
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-400 transition-colors hover:text-zinc-100"
          >
            <Github className="h-3.5 w-3.5" aria-hidden="true" />
            <span>GitHub</span>
          </a>
        )}
      </div>
    </article>
  );
}
