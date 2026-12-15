"use client";

import { useEffect, useState } from "react";
import { ImagePlus, Lock } from "lucide-react";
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

  const heightClass = size === "modal" ? "h-64 sm:h-80" : "h-52 sm:h-56";
  const showImage = Boolean(activeImage?.src) && !imageError;

  return (
    <div className="overflow-hidden rounded-xl border border-white/[0.08] bg-[#09090C]">
      {/* Barra superior estilo navegador */}
      <div className="flex items-center justify-between border-b border-white/[0.07] bg-[#131318] px-3.5 py-2.5">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-zinc-700/90" />
          <span className="h-2.5 w-2.5 rounded-full bg-zinc-700/90" />
          <span className="h-2.5 w-2.5 rounded-full bg-zinc-700/90" />
        </div>

        <div className="mx-3 flex max-w-[290px] flex-1 items-center justify-center gap-1.5 truncate rounded-md bg-[#09090C] px-2.5 py-0.5 font-mono text-[11px] text-zinc-400 ring-1 ring-white/[0.05]">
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

      {/* Captura real desde public/projects/ o contenedor visual limpio para anexar */}
      <div
        className={`relative w-full ${heightClass} overflow-hidden bg-gradient-to-br from-[#13131A] via-[#0D0D12] to-[#09090C]`}
      >
        {showImage && activeImage ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={activeImage.src}
            alt={activeImage.alt}
            onError={() => setImageError(true)}
            className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
          />
        ) : (
          <div className="relative flex h-full w-full flex-col items-center justify-center gap-2.5 px-6 text-center">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(59,130,246,0.12),transparent_55%),radial-gradient(circle_at_bottom_left,rgba(16,185,129,0.08),transparent_55%)]"
            />
            <span className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-zinc-400">
              <ImagePlus className="h-4 w-4" aria-hidden="true" />
            </span>
            <div className="relative">
              <p className="text-sm font-semibold tracking-tight text-zinc-100">
                {project.title}
              </p>
              <p className="mt-1 max-w-xs text-xs leading-relaxed text-zinc-400">
                {activeImage?.caption ?? project.tagline}
              </p>
            </div>
            {activeImage?.src && (
              <span className="relative mt-1 rounded-full border border-white/[0.08] bg-black/40 px-2.5 py-0.5 font-mono text-[10px] text-zinc-500">
                public{activeImage.src}
              </span>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
