import { Bot, Code2, GraduationCap, Sparkles } from "lucide-react";
import { PROFILE } from "@/data/profile";

const PILLAR_ICONS = {
  software: Code2,
  ai: Sparkles,
  agents: Bot,
} as const;

export function TechStack() {
  return (
    <section
      id="enfoque"
      className="scroll-mt-20 border-t border-white/[0.07] bg-[#08080A] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-widest text-[#10B981]">
            Enfoque principal
          </p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Software, IA y orquestación de agentes
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-base">
            Combino criterio de ingeniería de software con flujos modernos de
            inteligencia artificial y agentes para entregar productos sólidos
            con mayor precisión y velocidad.
          </p>
        </div>

        {/* 3 pilares con acabado visual refinado */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {PROFILE.focusPillars.map((pillar) => {
            const Icon =
              PILLAR_ICONS[pillar.id as keyof typeof PILLAR_ICONS] ?? Code2;

            return (
              <article
                key={pillar.id}
                className="group flex flex-col rounded-2xl bg-gradient-to-b from-[#141419] to-[#101014] p-6 ring-1 ring-white/[0.07] transition-all duration-300 hover:-translate-y-0.5 hover:ring-[#3B82F6]/40"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                    {pillar.eyebrow}
                  </span>
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.03] text-[#3B82F6] transition-colors group-hover:border-[#3B82F6]/40 group-hover:text-blue-400">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>

                <h3 className="mt-5 text-lg font-semibold tracking-tight text-white">
                  {pillar.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
                  {pillar.description}
                </p>
              </article>
            );
          })}
        </div>

        {/* Referencia breve y natural de formación académica (sin bloque de certificados) */}
        <div className="mt-14 flex flex-col gap-4 rounded-2xl border border-white/[0.07] bg-[#101014] px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.03] text-[#10B981]">
              <GraduationCap className="h-4 w-4" aria-hidden="true" />
            </span>
            <div>
              <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                Formación académica
              </p>
              <p className="mt-0.5 text-sm text-zinc-200">
                Tecnólogo en ADSO (SENA) · Etapa final de Ingeniería de Software
                (UNIMINUTO)
              </p>
            </div>
          </div>

          <span className="font-mono text-xs text-zinc-500 sm:text-right">
            {PROFILE.location}
          </span>
        </div>
      </div>
    </section>
  );
}
