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

  // 2 columnas amplias para 2 proyectos; escala automáticamente a 3 columnas con 3+
  const gridColsClass =
    paginatedProjects.length >= 3
      ? "grid-cols-1 md:grid-cols-2 xl:grid-cols-3"
      : "grid-cols-1 lg:grid-cols-2";

  return (
    <section
      id="proyectos"
      className="mx-auto max-w-6xl scroll-mt-20 px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
    >
      {/* Encabezado limpio */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono text-xs uppercase tracking-wider text-[#3B82F6]">
            Proyectos
          </p>
          <h2 className="mt-1.5 text-2xl font-semibold tracking-tight text-zinc-50 sm:text-3xl">
            Trabajo reciente y repositorios en producción
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-zinc-400">
            Proyectos reales publicados en mi GitHub. Selecciona cualquiera para
            ver su arquitectura, decisiones técnicas y enlaces directos.
          </p>
        </div>

        <p className="text-xs text-zinc-500">
          Mostrando{" "}
          <span className="font-medium text-zinc-300">
            {rangeStart}–{rangeEnd}
          </span>{" "}
          de <span className="font-medium text-zinc-300">{projects.length}</span>{" "}
          {projects.length === 1 ? "proyecto" : "proyectos"}
        </p>
      </div>

      {/* Cuadrícula de proyectos */}
      <div className={`mt-10 grid gap-8 ${gridColsClass}`}>
        {paginatedProjects.map((project) => (
          <ProjectCard
            key={project.slug}
            project={project}
            onExplore={setSelectedProject}
          />
        ))}
      </div>

      {/* Paginación amigable */}
      <nav
        aria-label="Paginación de proyectos"
        className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-zinc-800/80 pt-6"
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
            className="inline-flex items-center gap-1 rounded-lg border border-zinc-800 px-3 py-1.5 text-xs font-medium text-zinc-300 transition-colors hover:border-zinc-600 hover:bg-zinc-900 disabled:cursor-not-allowed disabled:opacity-40"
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
                    : "border-zinc-800 text-zinc-400 hover:border-zinc-600 hover:text-zinc-100"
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
            className="inline-flex items-center gap-1 rounded-lg border border-zinc-800 px-3 py-1.5 text-xs font-medium text-zinc-300 transition-colors hover:border-zinc-600 hover:bg-zinc-900 disabled:cursor-not-allowed disabled:opacity-40"
          >
            Siguiente
            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </nav>

      {/* Drawer lateral detallado */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
