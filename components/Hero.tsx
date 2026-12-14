"use client";

import { useState } from "react";
import {
  ArrowDownRight,
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  MapPin,
} from "lucide-react";
import { PROFILE } from "@/data/profile";

export function Hero() {
  const [avatarFailed, setAvatarFailed] = useState(false);
  const [copied, setCopied] = useState(false);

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
    <section
      id="perfil"
      className="scroll-mt-20 border-b border-zinc-800/80 bg-[#09090B]"
    >
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
          {/* Columna izquierda: Identidad y propuesta principal */}
          <div className="min-w-0 lg:col-span-7">
            <div className="flex flex-wrap items-center gap-4">
              <div className="relative shrink-0">
                <div className="flex h-20 w-20 items-center justify-center overflow-hidden rounded-full border border-zinc-700 bg-zinc-900">
                  {!avatarFailed ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={PROFILE.avatarUrl}
                      alt={`Foto de perfil de ${PROFILE.name}`}
                      onError={() => setAvatarFailed(true)}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <span className="font-mono text-xl font-semibold text-zinc-100">
                      {PROFILE.initials}
                    </span>
                  )}
                </div>
                <span
                  title="Disponible para proyectos y oportunidades"
                  className="absolute bottom-0.5 right-0.5 h-3.5 w-3.5 rounded-full border-2 border-[#09090B] bg-[#10B981]"
                />
              </div>

              <div className="min-w-0">
                <p className="inline-flex items-center gap-1.5 text-xs text-zinc-400">
                  <MapPin
                    className="h-3.5 w-3.5 shrink-0 text-zinc-500"
                    aria-hidden="true"
                  />
                  <span>{PROFILE.location}</span>
                </p>
                <p className="mt-1 text-xs font-medium text-[#10B981] sm:text-sm">
                  {PROFILE.focusLabel}
                </p>
              </div>
            </div>

            <h1 className="mt-6 text-3xl font-semibold tracking-tight text-zinc-50 sm:text-5xl">
              {PROFILE.name}
            </h1>

            <p className="mt-3 text-base font-medium leading-relaxed text-zinc-200">
              {PROFILE.primaryTitle}
            </p>

            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-zinc-400 sm:text-base">
              {PROFILE.bio}
            </p>

            {/* CTA principal */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="#proyectos"
                className="inline-flex items-center gap-2 rounded-lg bg-[#3B82F6] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-blue-500"
              >
                Ver proyectos
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#formacion"
                className="inline-flex items-center gap-2 rounded-lg border border-zinc-800 px-4 py-2.5 text-sm font-medium text-zinc-200 transition-colors hover:border-zinc-600 hover:bg-zinc-900"
              >
                Formación y certificado
              </a>
            </div>
          </div>

          {/* Columna derecha: Contacto directo visible + enfoque */}
          <aside className="space-y-6 border-t border-zinc-800/80 pt-6 lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
            {/* Bloque de contacto visible a simple vista */}
            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-zinc-500">
                Contacto directo
              </p>

              <div className="mt-4 space-y-2.5">
                {/* Correo visible con mailto + botón copiar */}
                <div className="flex min-w-0 items-center justify-between gap-2 rounded-xl border border-zinc-800 bg-[#111114] px-3.5 py-2.5">
                  <a
                    href={`mailto:${PROFILE.links.email}`}
                    className="inline-flex min-w-0 items-center gap-2.5 text-sm text-zinc-200 transition-colors hover:text-[#10B981]"
                  >
                    <Mail
                      className="h-4 w-4 shrink-0 text-[#10B981]"
                      aria-hidden="true"
                    />
                    <span className="truncate">{PROFILE.links.email}</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copiar correo electrónico"
                    className="inline-flex shrink-0 items-center gap-1 rounded-md border border-zinc-800 bg-[#09090B] px-2.5 py-1 text-xs text-zinc-300 transition-colors hover:border-zinc-600 hover:text-white"
                  >
                    {copied ? (
                      <>
                        <Check
                          className="h-3.5 w-3.5 text-[#10B981]"
                          aria-hidden="true"
                        />
                        <span className="text-[#10B981]">Copiado</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copiar</span>
                      </>
                    )}
                  </button>
                </div>

                {/* LinkedIn visible */}
                <a
                  href={PROFILE.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-w-0 items-center justify-between gap-2 rounded-xl border border-zinc-800 bg-[#111114] px-3.5 py-2.5 text-sm text-zinc-200 transition-colors hover:border-[#3B82F6]/60 hover:text-white"
                >
                  <span className="inline-flex min-w-0 items-center gap-2.5">
                    <Linkedin
                      className="h-4 w-4 shrink-0 text-[#3B82F6]"
                      aria-hidden="true"
                    />
                    <span className="truncate">
                      linkedin.com/in/sebastianruizchavarro
                    </span>
                  </span>
                  <span className="shrink-0 text-xs text-zinc-500">↗</span>
                </a>

                {/* GitHub visible */}
                <a
                  href={PROFILE.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-w-0 items-center justify-between gap-2 rounded-xl border border-zinc-800 bg-[#111114] px-3.5 py-2.5 text-sm text-zinc-200 transition-colors hover:border-zinc-600 hover:text-white"
                >
                  <span className="inline-flex min-w-0 items-center gap-2.5">
                    <Github
                      className="h-4 w-4 shrink-0 text-zinc-400"
                      aria-hidden="true"
                    />
                    <span className="truncate">github.com/Sebasrc2702</span>
                  </span>
                  <span className="shrink-0 text-xs text-zinc-500">↗</span>
                </a>
              </div>
            </div>

            {/* Resumen de pilares */}
            <div className="border-t border-zinc-800/80 pt-5">
              <p className="font-mono text-xs uppercase tracking-wider text-zinc-500">
                Ejes de trabajo
              </p>
              <ul className="mt-3 space-y-2 text-sm text-zinc-300">
                <li>
                  <span className="font-medium text-zinc-100">
                    Desarrollo de Software:
                  </span>{" "}
                  sistemas escalables, APIs y arquitectura limpia.
                </li>
                <li>
                  <span className="font-medium text-zinc-100">
                    Ciberseguridad:
                  </span>{" "}
                  control de accesos, redes y Linux seguro.
                </li>
                <li>
                  <span className="font-medium text-zinc-100">
                    Cloud &amp; IA:
                  </span>{" "}
                  Docker, Orca, nube e ingeniería asistida con IA.
                </li>
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
