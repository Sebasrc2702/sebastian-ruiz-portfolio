"use client";

import { useEffect, useState } from "react";
import { ImageIcon, Lock } from "lucide-react";
import type { Project, ProjectImage } from "@/data/projects";

interface ProjectPreviewProps {
  project: Project;
  image?: ProjectImage;
  size?: "card" | "modal";
}

function formatDisplayUrl(project: Project): string {
  if (project.liveUrl) {
    return project.liveUrl.replace(/^https?:\/\//, "").replace(/\/$/, "");
  }
  return `github.com/Sebasrc2702/${project.slug}`;
}

export function ProjectPreview({
  project,
  image,
  size = "card",
}: ProjectPreviewProps) {
  const activeImage = image ?? project.images[0];
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    setImageError(false);
  }, [activeImage?.src]);

  const heightClass = size === "modal" ? "h-64 sm:h-80" : "h-48 sm:h-52";
  const showImage = Boolean(activeImage?.src) && !imageError;

  return (
    <div className="overflow-hidden rounded-xl border border-zinc-800 bg-[#09090B]">
      {/* Marco limpio estilo navegador */}
      <div className="flex items-center justify-between border-b border-zinc-800/90 bg-[#111114] px-3 py-2">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="h-2 w-2 rounded-full bg-zinc-700" />
          <span className="h-2 w-2 rounded-full bg-zinc-700" />
          <span className="h-2 w-2 rounded-full bg-zinc-700" />
        </div>

        <div className="mx-3 flex max-w-[280px] flex-1 items-center justify-center gap-1.5 truncate rounded bg-[#09090B] px-2.5 py-0.5 font-mono text-[11px] text-zinc-400">
          <Lock
            className="h-2.5 w-2.5 shrink-0 text-[#10B981]"
            aria-hidden="true"
          />
          <span className="truncate">{formatDisplayUrl(project)}</span>
        </div>

        <span className="font-mono text-[10px] text-zinc-500">
          {project.year}
        </span>
      </div>

      {/* Captura real desde public/projects/ o marco limpio si aún no se sube */}
      <div
        className={`relative w-full ${heightClass} overflow-hidden bg-[#0C0C0F]`}
      >
        {showImage && activeImage ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={activeImage.src}
            alt={activeImage.alt}
            onError={() => setImageError(true)}
            className="h-full w-full object-cover object-top"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2 px-6 text-center">
            <ImageIcon
              className="h-5 w-5 text-zinc-600"
              aria-hidden="true"
            />
            <p className="text-sm font-medium text-zinc-300">{project.title}</p>
            <p className="max-w-xs text-xs text-zinc-500">
              {activeImage?.caption ?? project.tagline}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
