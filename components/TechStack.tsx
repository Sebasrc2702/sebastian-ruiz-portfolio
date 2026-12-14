import { Cloud, Code2, ShieldCheck, Sparkles } from "lucide-react";
import { PROFILE } from "@/data/profile";

const CAPABILITY_ICONS = {
  software: Code2,
  security: ShieldCheck,
  cloud: Cloud,
  ai: Sparkles,
} as const;

export function TechStack() {
  return (
    <section
      id="enfoque"
      className="scroll-mt-20 border-t border-zinc-800/80 bg-[#09090B] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-wider text-[#10B981]">
            Enfoque y Capacidades
          </p>
          <h2 className="mt-1.5 text-2xl font-semibold tracking-tight text-zinc-50 sm:text-3xl">
            Cómo construyo y opero software
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-zinc-400">
            Más allá de herramientas aisladas, combino desarrollo de software,
            criterios de ciberseguridad, cloud/contenedores e ingeniería
            potenciada con inteligencia artificial.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
          {PROFILE.capabilities.map((pillar) => {
            const Icon =
              CAPABILITY_ICONS[pillar.id as keyof typeof CAPABILITY_ICONS] ??
              Code2;

            return (
              <div
                key={pillar.id}
                className="border-t border-zinc-800 pt-5"
              >
                <div className="flex items-center gap-2.5">
                  <Icon
                    className="h-4 w-4 text-[#3B82F6]"
                    aria-hidden="true"
                  />
                  <h3 className="text-base font-semibold text-zinc-100">
                    {pillar.title}
                  </h3>
                </div>

                <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
                  {pillar.summary}
                </p>

                <ul className="mt-4 space-y-1.5 text-xs leading-relaxed text-zinc-300">
                  {pillar.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#10B981]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
