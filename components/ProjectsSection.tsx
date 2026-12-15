"use client";

import { useMemo, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { Project } from "@/data/projects";
import { ProjectCard } from "@/components/ProjectCard";
import { ProjectModal } from "@/components/ProjectModal";

interface ProjectsSectionProps {
  projects: Project[];
  pageSize?: number;
}

export function ProjectsSection({
  projects,
  pageSize = 4,
}: ProjectsSectionProps) {
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const totalPages = Math.max(1, Math.ceil(projects.length / pageSize));
  const safePage = Math.min(currentPage, totalPages);

  const paginatedProjects = useMemo(() => {
    const start = (safePage - 1) * pageSize;
    return projects.slice(start, start + pageSize);
  }, [projects, safePage, pageSize]);

  const rangeStart = projects.length === 0 ? 0 : (safePage - 1) * pageSize + 1;
  const rangeEnd = Math.min(safePage * pageSize, projects.length);

  const gridColsClass =
    paginatedProjects.length >= 3
      ? "grid-cols-1 md:grid-cols-2 xl:grid-cols-3"
      : "grid-cols-1 lg:grid-cols-2";

  return (
    <section
      id="proyectos"
      className="mx-auto max-w-6xl scroll-mt-20 px-4 py-20 sm:px-6 sm:py-24 lg:px-8"
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-[#3B82F6]">
            Proyectos destacados
          </p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Productos en vivo y arquitectura real
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-zinc-400 sm:text-base">
            Cada proyecto incluye acceso directo al sitio web, detalle técnico y
            código fuente en GitHub.
          </p>
        </div>

        <p className="font-mono text-xs text-zinc-500">
          Mostrando{" "}
          <span className="font-medium text-zinc-200">
            {rangeStart}–{rangeEnd}
          </span>{" "}
          de <span className="font-medium text-zinc-200">{projects.length}</span>
        </p>
      </div>

      <div className={`mt-12 grid gap-8 ${gridColsClass}`}>
        {paginatedProjects.map((project) => (
          <ProjectCard
            key={project.slug}
            project={project}
            onExplore={setSelectedProject}
          />
        ))}
      </div>

      {/* Paginación amigable preparada para crecer */}
      <nav
        aria-label="Paginación de proyectos"
        className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] pt-6"
      >
        <p className="text-xs text-zinc-500">
          Página <span className="font-medium text-zinc-200">{safePage}</span> de{" "}
          <span className="font-medium text-zinc-200">{totalPages}</span>
        </p>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            disabled={safePage <= 1}
            onClick={() => setCurrentPage((page) => Math.max(1, page - 1))}
            className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-white/[0.02] px-3 py-1.5 text-xs font-medium text-zinc-300 transition-colors hover:border-white/20 hover:bg-white/[0.06] disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Anterior
          </button>

          {Array.from({ length: totalPages }, (_, index) => {
            const pageNumber = index + 1;
            const isActive = pageNumber === safePage;
            return (
              <button
                key={pageNumber}
                type="button"
                aria-current={isActive ? "page" : undefined}
                onClick={() => setCurrentPage(pageNumber)}
                className={`min-w-[32px] rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors ${
                  isActive
                    ? "border-[#3B82F6] bg-[#3B82F6] text-white"
                    : "border-white/10 text-zinc-400 hover:border-white/20 hover:text-zinc-100"
                }`}
              >
                {pageNumber}
              </button>
            );
          })}

          <button
            type="button"
            disabled={safePage >= totalPages}
            onClick={() =>
              setCurrentPage((page) => Math.min(totalPages, page + 1))
            }
            className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-white/[0.02] px-3 py-1.5 text-xs font-medium text-zinc-300 transition-colors hover:border-white/20 hover:bg-white/[0.06] disabled:cursor-not-allowed disabled:opacity-40"
          >
            Siguiente
            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </nav>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
