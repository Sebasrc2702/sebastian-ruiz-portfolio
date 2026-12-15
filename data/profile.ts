export interface ProfileLinks {
  github: string;
  linkedin: string;
  email: string;
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  status: string;
}

export interface FocusPillar {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
}

export interface Profile {
  name: string;
  shortName: string;
  initials: string;
  avatarUrl: string;
  headline: string;
  focusLabel: string;
  bio: string;
  location: string;
  links: ProfileLinks;
  education: EducationItem[];
  focusPillars: FocusPillar[];
}

export const PROFILE: Profile = {
  name: "Sebastian Ruiz Chavarro",
  shortName: "Sebastian Ruiz",
  initials: "SR",
  avatarUrl: "/avatar.jpg",
  focusLabel:
    "Desarrollo de Software · Inteligencia Artificial · Orquestación de Agentes",
  headline:
    "Construyo software moderno, flujos con inteligencia artificial y sistemas de agentes orientados a producción.",
  bio: "Desarrollador de software enfocado en crear productos claros, mantenibles y escalables —incluyendo sistemas robustos en Java cuando la arquitectura lo exige— potenciando el ciclo completo de ingeniería mediante desarrollo asistido por IA y orquestación de agentes.",
  location: "Villavicencio, Meta, Colombia",
  links: {
    github: "https://github.com/Sebasrc2702",
    linkedin: "https://www.linkedin.com/in/sebastianruizchavarro",
    email: "sebitas1gabriela@gmail.com",
  },
  education: [
    {
      id: "uniminuto",
      degree: "Ingeniería de Software (Etapa final)",
      institution: "UNIMINUTO",
      status: "En curso",
    },
    {
      id: "sena",
      degree: "Tecnólogo en Análisis y Desarrollo de Software (ADSO)",
      institution: "SENA",
      status: "Titulado",
    },
  ],
  focusPillars: [
    {
      id: "software",
      eyebrow: "01 · Ingeniería",
      title: "Desarrollo de Software",
      description:
        "Diseño y construcción de aplicaciones web, plataformas SaaS y sistemas robustos (incluyendo backend en Java cuando el dominio lo requiere) con foco en claridad, arquitectura limpia y resultados reales en producción.",
    },
    {
      id: "ai",
      eyebrow: "02 · Inteligencia Artificial",
      title: "Desarrollo con IA",
      description:
        "Integración práctica de modelos e herramientas de inteligencia artificial en el desarrollo de producto: desde el diseño y prototipado hasta la implementación, validación y entrega continua con criterio técnico.",
    },
    {
      id: "agents",
      eyebrow: "03 · Automatización",
      title: "Orquestación de Agentes",
      description:
        "Diseño de flujos de trabajo con agentes autónomos y especializados para automatizar tareas técnicas, coordinar procesos complejos y multiplicar la velocidad de entrega sin sacrificar control ni calidad.",
    },
  ],
};
