export interface ProfileLinks {
  github: string;
  linkedin: string;
  email: string;
  platzi: string;
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  period: string;
  status: string;
  summary: string;
}

export interface CapabilityPillar {
  id: string;
  title: string;
  summary: string;
  highlights: string[];
}

export interface CertificateAsset {
  title: string;
  institution: string;
  primarySrc: string;
  fallbackSrc: string;
}

export interface Profile {
  name: string;
  shortName: string;
  initials: string;
  avatarUrl: string;
  primaryTitle: string;
  focusLabel: string;
  bio: string;
  location: string;
  links: ProfileLinks;
  education: EducationItem[];
  technologistCertificate: CertificateAsset;
  capabilities: CapabilityPillar[];
}

export const PROFILE: Profile = {
  name: "Sebastian Ruiz Chavarro",
  shortName: "Sebastian Ruiz",
  initials: "SR",
  avatarUrl: "/avatar.jpg",
  primaryTitle:
    "Tecnólogo en Análisis y Desarrollo de Software (SENA) · Etapa Final de Ingeniería de Software (UNIMINUTO)",
  focusLabel: "Desarrollo de Software · Ciberseguridad · Cloud",
  bio: "Construyo soluciones de software confiables integrando desarrollo backend y full-stack, criterios de ciberseguridad (control de accesos, redes, buenas prácticas y administración en Linux), entornos cloud y contenedores (Docker, Orca y despliegue en la nube) y flujos de ingeniería potenciados con inteligencia artificial.",
  location: "Villavicencio, Meta, Colombia",
  links: {
    github: "https://github.com/Sebasrc2702",
    linkedin: "https://www.linkedin.com/in/sebastianruizchavarro",
    email: "sebitas1gabriela@gmail.com",
    platzi: "https://platzi.com/@sebitas1gabriela/",
  },
  education: [
    {
      id: "uniminuto",
      degree: "Ingeniería de Software",
      institution: "Corporación Universitaria Minuto de Dios (UNIMINUTO)",
      period: "Etapa final · En curso",
      status: "Homologación",
      summary:
        "Profundización en arquitectura de software, ingeniería web, bases de datos avanzadas, sistemas operativos y redes.",
    },
    {
      id: "sena",
      degree: "Tecnólogo en Análisis y Desarrollo de Software (ADSO)",
      institution: "SENA — Centro de Industria y Servicios del Meta",
      period: "Graduado",
      status: "Titulado",
      summary:
        "Base sólida en ciclo de vida del software, diseño relacional de datos, lógica backend y construcción de aplicaciones web.",
    },
  ],
  technologistCertificate: {
    title: "Certificación de Tecnólogo en Análisis y Desarrollo de Software",
    institution: "SENA — Centro de Industria y Servicios del Meta",
    primarySrc: "/certificado-tecnologo.jpg",
    fallbackSrc: "/certificado-tecnologo.png",
  },
  capabilities: [
    {
      id: "software",
      title: "Desarrollo de Software",
      summary:
        "Diseño y construcción de aplicaciones web, APIs REST y sistemas multi-tenant con código limpio, mantenible y orientado a producción.",
      highlights: [
        "Arquitectura backend y modelado de datos relacionales",
        "Diseño modular orientado a escalabilidad y mantenibilidad",
      ],
    },
    {
      id: "security",
      title: "Ciberseguridad",
      summary:
        "Aplicación práctica de seguridad desde el diseño: control de accesos, aislamiento de datos, redes y operación segura sobre Linux.",
      highlights: [
        "Control de accesos por roles (RBAC) y aislamiento multi-tenant (RLS)",
        "Fundamentos de redes, protocolos y administración segura en Linux",
      ],
    },
    {
      id: "cloud",
      title: "Cloud & Contenedores",
      summary:
        "Empaquetado reproducible, operación en contenedores y despliegue continuo de aplicaciones en entornos cloud modernos.",
      highlights: [
        "Docker, flujos de trabajo con herramientas como Orca y Linux",
        "Despliegue continuo en la nube (AWS Amplify y Vercel)",
      ],
    },
    {
      id: "ai",
      title: "Ingeniería potenciada con IA",
      summary:
        "Uso práctico de inteligencia artificial aplicada al ciclo de desarrollo para acelerar diseño, implementación, pruebas y documentación.",
      highlights: [
        "Flujos asistidos con IA manteniendo criterio arquitectónico y revisión rigurosa",
        "Iteración rápida de prototipos a sistemas listos para producción",
      ],
    },
  ],
};
