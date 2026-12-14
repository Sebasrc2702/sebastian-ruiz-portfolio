"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Award, Maximize2, ShieldCheck, X } from "lucide-react";
import { PROFILE } from "@/data/profile";

export function EducationTimeline() {
  const { technologistCertificate } = PROFILE;
  const [certSrc, setCertSrc] = useState(technologistCertificate.primarySrc);
  const [certUnavailable, setCertUnavailable] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleCertError = () => {
    if (certSrc === technologistCertificate.primarySrc) {
      setCertSrc(technologistCertificate.fallbackSrc);
    } else {
      setCertUnavailable(true);
    }
  };

  useEffect(() => {
    if (!isModalOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsModalOpen(false);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isModalOpen]);

  return (
    <section
      id="formacion"
      className="scroll-mt-20 border-t border-zinc-800/80 bg-[#09090B] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-wider text-[#3B82F6]">
            Formación
          </p>
          <h2 className="mt-1.5 text-2xl font-semibold tracking-tight text-zinc-50 sm:text-3xl">
            Educación formal y certificación profesional
          </h2>
        </div>

        {/* Educación formal: UNIMINUTO + SENA */}
        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
          {PROFILE.education.map((item) => (
            <div key={item.id} className="border-t border-zinc-800 pt-5">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="font-mono text-zinc-400">{item.period}</span>
                <span className="font-medium text-[#10B981]">
                  {item.status}
                </span>
              </div>
              <h3 className="mt-2.5 text-lg font-semibold text-zinc-100">
                {item.degree}
              </h3>
              <p className="mt-1 text-sm text-zinc-400">{item.institution}</p>
              <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                {item.summary}
              </p>
            </div>
          ))}
        </div>

        {/* Certificado del Tecnólogo + Formación complementaria */}
        <div className="mt-12 grid grid-cols-1 items-start gap-8 border-t border-zinc-800/80 pt-10 lg:grid-cols-12">
          {/* Espacio visual para la certificación del tecnólogo */}
          <div className="lg:col-span-7">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="font-mono text-xs uppercase tracking-wider text-[#10B981]">
                  Titulación verificable
                </p>
                <h3 className="mt-1 text-base font-semibold text-zinc-100">
                  {technologistCertificate.title}
                </h3>
                <p className="mt-0.5 text-xs text-zinc-400">
                  {technologistCertificate.institution}
                </p>
              </div>
            </div>

            {!certUnavailable ? (
              <button
                type="button"
                onClick={() => setIsModalOpen(true)}
                className="group relative mt-4 block w-full overflow-hidden rounded-xl border border-zinc-800 bg-[#111114] text-left transition-colors hover:border-[#3B82F6]/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6]"
                aria-label="Ampliar imagen de la certificación de tecnólogo"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0C0C0F]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={certSrc}
                    alt={technologistCertificate.title}
                    onError={handleCertError}
                    className="h-full w-full object-contain p-2 transition-transform duration-300 group-hover:scale-[1.01]"
                  />
                </div>
                <div className="flex items-center justify-between border-t border-zinc-800/90 px-4 py-2.5 text-xs text-zinc-400">
                  <span>Haz clic para ver el certificado ampliado</span>
                  <span className="inline-flex items-center gap-1 font-medium text-[#3B82F6]">
                    <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                    Ampliar
                  </span>
                </div>
              </button>
            ) : (
              <div className="mt-4 flex aspect-[16/10] w-full flex-col items-center justify-center rounded-xl border border-dashed border-zinc-800 bg-[#111114] px-6 text-center">
                <Award
                  className="h-7 w-7 text-[#10B981]"
                  aria-hidden="true"
                />
                <p className="mt-3 text-sm font-medium text-zinc-200">
                  Espacio listo para tu certificado de Tecnólogo (SENA)
                </p>
                <p className="mt-1.5 max-w-md text-xs leading-relaxed text-zinc-400">
                  Guarda la imagen en{" "}
                  <code className="rounded bg-zinc-900 px-1.5 py-0.5 font-mono text-zinc-300">
                    public/certificado-tecnologo.jpg
                  </code>{" "}
                  o{" "}
                  <code className="rounded bg-zinc-900 px-1.5 py-0.5 font-mono text-zinc-300">
                    .png
                  </code>{" "}
                  y aparecerá aquí con vista ampliada al hacer clic.
                </p>
              </div>
            )}
          </div>

          {/* Formación complementaria concisa */}
          <div className="space-y-4 lg:col-span-5">
            <p className="font-mono text-xs uppercase tracking-wider text-zinc-500">
              Formación complementaria
            </p>

            <div className="rounded-xl border border-zinc-800/90 bg-[#111114] p-5">
              <div className="flex items-start gap-3">
                <ShieldCheck
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#10B981]"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs font-medium text-[#10B981]">
                    Cisco Networking Academy
                  </p>
                  <h4 className="mt-1 text-sm font-semibold text-zinc-100">
                    Redes y Ciberseguridad
                  </h4>
                  <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
                    Fundamentos de redes, protocolos, control de accesos y
                    buenas prácticas de seguridad en infraestructura.
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-zinc-800/90 bg-[#111114] p-5">
              <p className="text-xs font-medium text-[#3B82F6]">Platzi</p>
              <h4 className="mt-1 text-sm font-semibold text-zinc-100">
                Formación continua en Backend, Linux y Contenedores
              </h4>
              <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
                Rutas aprobadas en desarrollo backend, bases de datos,
                administración de servidores Linux y contenerización.
              </p>
              <a
                href={PROFILE.links.platzi}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3.5 inline-flex items-center gap-1.5 text-xs font-medium text-[#3B82F6] transition-colors hover:text-blue-400"
              >
                <span>Ver perfil y certificados en Platzi</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Modal ampliado del certificado */}
      {isModalOpen && !certUnavailable && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={technologistCertificate.title}
          onClick={() => setIsModalOpen(false)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-4xl overflow-hidden rounded-2xl border border-zinc-800 bg-[#09090B] shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-zinc-800 px-5 py-3.5">
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-zinc-100">
                  {technologistCertificate.title}
                </p>
                <p className="truncate text-xs text-zinc-400">
                  {technologistCertificate.institution}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                aria-label="Cerrar vista previa del certificado"
                className="rounded-lg border border-zinc-800 p-1.5 text-zinc-400 transition-colors hover:border-zinc-600 hover:text-white"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            <div className="max-h-[78vh] overflow-auto bg-[#0C0C0F] p-4">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={certSrc}
                alt={technologistCertificate.title}
                className="mx-auto max-h-[72vh] w-auto rounded-lg object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
