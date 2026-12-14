"use client";

import { useState } from "react";
import {
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  MapPin,
} from "lucide-react";
import { PROFILE } from "@/data/profile";

export function Footer() {
  const [copied, setCopied] = useState(false);
  const currentYear = new Date().getFullYear();

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.links.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <footer
      id="contacto"
      className="border-t border-[#27272A] bg-[#111114]/70"
    >
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-lg font-semibold tracking-tight text-zinc-100">
              {PROFILE.name}
            </h2>
            <p className="mt-1 max-w-md text-xs leading-relaxed text-zinc-400 sm:text-sm">
              {PROFILE.focusLabel}
            </p>
            <p className="mt-2 inline-flex items-center gap-1.5 text-xs text-zinc-500">
              <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
              {PROFILE.location}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href={PROFILE.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-[#27272A] bg-[#09090B] px-3.5 py-2 text-xs font-medium text-zinc-200 transition-colors hover:border-[#3B82F6]/60 hover:text-white"
            >
              <Linkedin className="h-4 w-4 text-[#3B82F6]" aria-hidden="true" />
              LinkedIn
            </a>

            <a
              href={PROFILE.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-[#27272A] bg-[#09090B] px-3.5 py-2 text-xs font-medium text-zinc-200 transition-colors hover:border-zinc-500 hover:text-white"
            >
              <Github className="h-4 w-4 text-zinc-400" aria-hidden="true" />
              GitHub
            </a>

            <a
              href={PROFILE.links.platzi}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#27272A] bg-[#09090B] px-3.5 py-2 text-xs font-medium text-zinc-200 transition-colors hover:border-[#10B981]/60 hover:text-white"
            >
              <span>Platzi</span>
              <ArrowUpRight
                className="h-3.5 w-3.5 text-[#10B981]"
                aria-hidden="true"
              />
            </a>

            <div className="inline-flex items-center overflow-hidden rounded-xl border border-[#27272A] bg-[#09090B]">
              <a
                href={`mailto:${PROFILE.links.email}`}
                className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium text-zinc-200 transition-colors hover:text-[#10B981]"
              >
                <Mail className="h-4 w-4 text-[#10B981]" aria-hidden="true" />
                <span>{PROFILE.links.email}</span>
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copiar correo electrónico"
                className="inline-flex items-center gap-1 border-l border-[#27272A] px-2.5 py-2 font-mono text-[11px] text-zinc-400 transition-colors hover:text-white"
              >
                {copied ? (
                  <Check
                    className="h-3.5 w-3.5 text-[#10B981]"
                    aria-hidden="true"
                  />
                ) : (
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-2 border-t border-[#27272A]/80 pt-6 text-xs text-zinc-500 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {currentYear} {PROFILE.name}. Todos los derechos reservados.
          </p>
          <p className="font-mono text-[11px]">
            Next.js App Router · TypeScript · Tailwind CSS · AWS Amplify Ready
          </p>
        </div>
      </div>
    </footer>
  );
}
