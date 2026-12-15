"use client";

import { useEffect, useState } from "react";
import { Check, ExternalLink, Github, X } from "lucide-react";
import type { Project } from "@/data/projects";
import { ProjectPreview } from "@/components/ProjectPreview";

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  useEffect(() => {
    setActiveImageIndex(0);
  }, [project?.slug]);

  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const activeImage = project.images[activeImageIndex] ?? project.images[0];

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/80 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="relative flex h-full w-full max-w-2xl flex-col border-l border-white/10 bg-[#0A0A0D] shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-white/[0.08] bg-[#111116] px-6 py-5">
          <div>
            <p className="font-mono text-xs text-zinc-400">
              {project.category} · {project.status} · {project.year}
            </p>
            <h2
              id="project-modal-title"
              className="mt-1 text-xl font-semibold tracking-tight text-white sm:text-2xl"
            >
              {project.title}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar detalle del proyecto"
            className="rounded-xl border border-white/10 bg-white/[0.03] p-2 text-zinc-400 transition-colors hover:border-white/20 hover:text-white"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 space-y-8 overflow-y-auto px-6 py-6">
          <div>
            <ProjectPreview
              project={project}
              image={activeImage}
              size="modal"
            />

            {project.images.length > 1 && (
              <div className="mt-3 flex flex-wrap gap-2">
                {project.images.map((img, index) => (
                  <button
                    key={`${project.slug}-img-${index}`}
                    type="button"
                    onClick={() => setActiveImageIndex(index)}
                    className={`rounded-lg border px-2.5 py-1 font-mono text-xs transition-colors ${
                      index === activeImageIndex
                        ? "border-[#3B82F6] bg-[#3B82F6]/15 text-[#3B82F6]"
                        : "border-white/10 text-zinc-400 hover:text-zinc-200"
                    }`}
                  >
                    Vista {index + 1}
                  </button>
                ))}
              </div>
            )}
          </div>

          <p className="text-sm leading-relaxed text-zinc-300 sm:text-base">
            {project.summary}
          </p>

          <div className="space-y-6 border-t border-white/[0.08] pt-6">
            <section>
              <h3 className="text-sm font-semibold text-white">
                Problema resuelto
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                {project.problemSolved}
              </p>
            </section>

            <section>
              <h3 className="text-sm font-semibold text-white">
                Arquitectura y decisiones clave
              </h3>
              <ul className="mt-3 space-y-2.5">
                {project.architectureHighlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-zinc-300"
                  >
                    <Check
                      className="mt-1 h-3.5 w-3.5 shrink-0 text-[#10B981]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            {project.modules && project.modules.length > 0 && (
              <section>
                <h3 className="text-sm font-semibold text-white">
                  Módulos implementados
                </h3>
                <ul className="mt-3 space-y-1.5 text-sm text-zinc-400">
                  {project.modules.map((mod) => (
                    <li key={mod}>• {mod}</li>
                  ))}
                </ul>
              </section>
            )}

            {project.dsmsp && (
              <section className="rounded-xl border border-white/[0.08] bg-white/[0.02] p-4">
                <h3 className="text-sm font-semibold text-white">
                  Integración DSMSP
                </h3>
                {project.dsmsp.role && (
                  <p className="mt-1 text-xs text-zinc-400">
                    {project.dsmsp.role}
                  </p>
                )}
                <code className="mt-2 block truncate rounded-md bg-black/50 px-2.5 py-1.5 font-mono text-xs text-zinc-300">
                  {project.dsmsp.endpointOrCommand}
                </code>
              </section>
            )}

            <section>
              <h3 className="text-sm font-semibold text-white">
                Enfoque del proyecto
              </h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {project.highlights.map((item) => (
                  <span
                    key={item}
                    className="rounded-lg border border-white/[0.08] bg-white/[0.03] px-3 py-1 text-xs text-zinc-200"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </section>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] bg-[#111116] px-6 py-4">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-white/10 px-4 py-2 text-sm font-medium text-zinc-300 transition-colors hover:border-white/20 hover:text-white"
          >
            Cerrar
          </button>

          <div className="flex flex-wrap items-center gap-2.5">
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-2 text-sm font-medium text-zinc-200 transition-colors hover:bg-white/[0.08]"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                Repositorio
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-[#3B82F6] px-4 py-2 text-sm font-medium text-white shadow-sm shadow-[#3B82F6]/25 transition-colors hover:bg-blue-500"
              >
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
                Visitar sitio web
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
