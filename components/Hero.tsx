"use client";

import { useState } from "react";
import {
  ArrowDownRight,
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Sparkles,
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
      className="relative scroll-mt-20 overflow-hidden border-b border-white/[0.07] bg-[#08080A]"
    >
      {/* Iluminación ambiental editorial sutil */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/4 h-[28rem] w-[36rem] -translate-x-1/2 rounded-full bg-[#3B82F6]/[0.09] blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 right-0 h-[22rem] w-[28rem] rounded-full bg-[#10B981]/[0.06] blur-[110px]"
      />

      <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Columna izquierda: Portada editorial de alto contraste */}
          <div className="min-w-0 lg:col-span-7">
            <div className="flex flex-wrap items-center gap-4">
              <div className="relative shrink-0">
                <div className="flex h-20 w-20 items-center justify-center overflow-hidden rounded-full bg-zinc-900 ring-2 ring-white/15 ring-offset-2 ring-offset-[#08080A]">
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
                  title="Disponible para proyectos y colaboraciones"
                  className="absolute bottom-0.5 right-0.5 h-3.5 w-3.5 rounded-full border-2 border-[#08080A] bg-[#10B981]"
                />
              </div>

              <div className="min-w-0 space-y-1">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#3B82F6]/30 bg-[#3B82F6]/10 px-3 py-1 text-xs font-medium text-blue-300">
                  <Sparkles className="h-3 w-3 text-[#3B82F6]" aria-hidden="true" />
                  <span>{PROFILE.focusLabel}</span>
                </span>
                <p className="flex items-center gap-1.5 pl-0.5 text-xs text-zinc-400">
                  <MapPin
                    className="h-3.5 w-3.5 shrink-0 text-zinc-500"
                    aria-hidden="true"
                  />
                  <span>{PROFILE.location}</span>
                </p>
              </div>
            </div>

            <h1 className="mt-7 text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-[3.35rem] lg:leading-[1.08]">
              {PROFILE.name}
            </h1>

            <p className="mt-4 max-w-2xl text-lg font-medium leading-snug text-zinc-200 sm:text-xl">
              {PROFILE.headline}
            </p>

            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-zinc-400 sm:text-base">
              {PROFILE.bio}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#proyectos"
                className="inline-flex items-center gap-2 rounded-xl bg-[#3B82F6] px-5 py-3 text-sm font-medium text-white shadow-lg shadow-[#3B82F6]/20 transition-all duration-200 hover:bg-blue-500"
              >
                <span>Explorar proyectos</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#enfoque"
                className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-5 py-3 text-sm font-medium text-zinc-200 transition-all duration-200 hover:border-white/20 hover:bg-white/[0.06]"
              >
                <span>Cómo trabajo</span>
              </a>
            </div>
          </div>

          {/* Columna derecha: Tarjeta refinada de contacto directo y formación breve */}
          <aside className="lg:col-span-5">
            <div className="rounded-2xl bg-gradient-to-b from-[#151519] to-[#101013] p-6 ring-1 ring-white/[0.08] shadow-2xl shadow-black/40 sm:p-7">
              <p className="font-mono text-[11px] uppercase tracking-widest text-zinc-400">
                Contacto directo
              </p>

              <div className="mt-4 space-y-2.5">
                {/* Correo visible + copiar */}
                <div className="flex min-w-0 items-center justify-between gap-2 rounded-xl border border-white/[0.07] bg-[#0B0B0E] px-3.5 py-2.5 transition-colors hover:border-white/15">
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
                    className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1 text-xs font-medium text-zinc-300 transition-colors hover:border-white/20 hover:text-white"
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

                {/* LinkedIn */}
                <a
                  href={PROFILE.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex min-w-0 items-center justify-between gap-2 rounded-xl border border-white/[0.07] bg-[#0B0B0E] px-3.5 py-2.5 text-sm text-zinc-200 transition-all hover:border-[#3B82F6]/45 hover:text-white"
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
                  <ArrowUpRight
                    className="h-4 w-4 shrink-0 text-zinc-500 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-zinc-200"
                    aria-hidden="true"
                  />
                </a>

                {/* GitHub */}
                <a
                  href={PROFILE.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex min-w-0 items-center justify-between gap-2 rounded-xl border border-white/[0.07] bg-[#0B0B0E] px-3.5 py-2.5 text-sm text-zinc-200 transition-all hover:border-white/20 hover:text-white"
                >
                  <span className="inline-flex min-w-0 items-center gap-2.5">
                    <Github
                      className="h-4 w-4 shrink-0 text-zinc-400"
                      aria-hidden="true"
                    />
                    <span className="truncate">github.com/Sebasrc2702</span>
                  </span>
                  <ArrowUpRight
                    className="h-4 w-4 shrink-0 text-zinc-500 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-zinc-200"
                    aria-hidden="true"
                  />
                </a>
              </div>

              {/* Referencia breve y natural de formación */}
              <div className="mt-6 border-t border-white/[0.07] pt-5">
                <p className="font-mono text-[11px] uppercase tracking-widest text-zinc-500">
                  Formación
                </p>
                <ul className="mt-3 space-y-2">
                  {PROFILE.education.map((item) => (
                    <li
                      key={item.id}
                      className="flex items-baseline justify-between gap-3 text-xs"
                    >
                      <span className="font-medium text-zinc-200">
                        {item.degree}
                      </span>
                      <span className="shrink-0 font-mono text-zinc-500">
                        {item.institution}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
