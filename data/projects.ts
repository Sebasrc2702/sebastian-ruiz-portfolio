export type ProjectStatus =
  | "En producción"
  | "Completado"
  | "Repositorio público";

export interface ProjectImage {
  /**
   * Ruta pública de la captura real dentro de `public/projects/`
   * (ej. "/projects/sheargrid.png").
   * Si el archivo aún no existe en `public/projects/`, se muestra un marco limpio sin inventar capturas.
   */
  src: string;
  alt: string;
  caption?: string;
}

export interface Project {
  slug: string;
  title: string;
  tagline: string;
  category: string;
  status: ProjectStatus;
  featured: boolean;
  year: string;
  summary: string;
  problemSolved: string;
  architectureHighlights: string[];
  modules?: string[];
  /** Etiquetas clave del proyecto (concisas, sin saturar) */
  stack: string[];
  liveUrl?: string;
  repoUrl?: string;
  images: ProjectImage[];
}

/**
 * Fuente única de verdad de los proyectos del portafolio (basados en los repositorios públicos).
 * Para agregar un nuevo proyecto, pega un objeto al final del arreglo `PROJECTS`
 * y guarda su captura real en `public/projects/<slug>.png`.
 *
 * PLANTILLA RÁPIDA:
 * {
 *   slug: "mi-proyecto",
 *   title: "Nombre del Proyecto",
 *   tagline: "Descripción concisa del propósito real del proyecto.",
 *   category: "Cloud & Backend",
 *   status: "Repositorio público",
 *   featured: false,
 *   year: "2026",
 *   summary: "Resumen claro de qué construye el proyecto.",
 *   problemSolved: "Problema concreto que resuelve.",
 *   architectureHighlights: [
 *     "Decisión real de arquitectura o seguridad #1",
 *     "Decisión real de despliegue o datos #2",
 *   ],
 *   modules: ["Módulo 1", "Módulo 2"],
 *   stack: ["Backend", "PostgreSQL", "Docker"],
 *   liveUrl: "https://ejemplo.com",
 *   repoUrl: "https://github.com/Sebasrc2702/mi-proyecto",
 *   images: [
 *     {
 *       src: "/projects/mi-proyecto.png",
 *       alt: "Vista principal del proyecto",
 *       caption: "Captura principal del sistema",
 *     },
 *   ],
 * },
 */
export const PROJECTS: Project[] = [
  {
    slug: "sheargrid",
    title: "ShearGrid",
    tagline:
      "Plataforma SaaS multi-tenant para agendamiento en tiempo real y operación integral de barberías.",
    category: "SaaS Multi-Tenant",
    status: "En producción",
    featured: true,
    year: "2025",
    summary:
      "Monorepo con backend y frontend desacoplados para la gestión operativa de barberías: portal público por sucursal (/[slug]/reservar), motor de disponibilidad en tiempo real, sincronización bidireccional con Google Calendar y control de acceso por roles.",
    problemSolved:
      "Resuelve el desorden del agendamiento manual y el cruce de horarios en barberías con múltiples barberos o sedes, automatizando disponibilidad, notificaciones por correo y aislamiento seguro de datos entre clientes.",
    architectureHighlights: [
      "Monorepo con workspaces separados para backend (Node.js, Express, TypeScript) y frontend (React, Vite).",
      "Aislamiento multi-tenant estricto en PostgreSQL (Supabase) mediante Row-Level Security (RLS).",
      "Control de acceso basado en roles (RBAC de 4 niveles) para segmentar paneles y permisos.",
      "Sincronización bidireccional con Google Calendar y correos transaccionales (SMTP) con tokens UUID.",
      "Preparado para contenedores con Docker y despliegue continuo en la nube.",
    ],
    modules: [
      "Portal público de reservas por sucursal (/[slug]/reservar)",
      "Motor de disponibilidad en tiempo real con control de turnos y bloqueos",
      "Sincronización bidireccional con Google Calendar y notificaciones SMTP",
      "Aislamiento multi-tenant con RLS y RBAC de 4 niveles",
    ],
    stack: ["Node.js & Express", "TypeScript", "PostgreSQL (RLS)", "Docker"],
    liveUrl: "https://sheargrid.com",
    repoUrl: "https://github.com/Sebasrc2702/ShearGrid",
    images: [
      {
        src: "/projects/sheargrid.png",
        alt: "Captura de ShearGrid — Plataforma SaaS multi-tenant para barberías",
        caption: "Portal de agendamiento y gestión multi-sede de ShearGrid",
      },
    ],
  },
  {
    slug: "galardon-jairo-dario-restrepo",
    title: "Galardón Javier Darío Restrepo 2026",
    tagline:
      "Sitio web institucional y periodístico oficial — La Constelación Ética (3 de diciembre).",
    category: "Plataforma Institucional",
    status: "Completado",
    featured: true,
    year: "2026",
    summary:
      "Sitio web oficial desarrollado para el Galardón de Periodismo Javier Darío Restrepo 2026, inspirado en la línea editorial de Sociedad Para Todos y organizado junto a DISNNET Agencia de Prensa — Prensa Social.",
    problemSolved:
      "Centraliza la identidad gráfica, la memoria histórica y los pilares éticos del reconocimiento en una plataforma institucional rápida, clara y accesible desde cualquier dispositivo.",
    architectureHighlights: [
      "Arquitectura modular en componentes Astro independientes (Header, HeroBanner, PillarsSection, GallerySection, LegacySection y Footer).",
      "Generación estática enfocada en tiempos de carga rápidos y SEO/OpenGraph institucional.",
      "Galería histórica con fotografía de archivo y visor ampliado de la gráfica oficial 2026.",
      "Despliegue automatizado en Vercel conectado directamente al repositorio público.",
    ],
    modules: [
      "Cabecera editorial con gráfica oficial y visor ampliado",
      "Los Tres Pilares del Galardón (Integridad Periodística)",
      "Galería histórica y reseña sobre ética periodística",
      "Tribuna Reflexiva y aliados (Sociedad Para Todos · DISNNET)",
    ],
    stack: ["Astro", "Tailwind CSS", "SEO & Rendimiento", "Vercel"],
    liveUrl: "https://galardon-javier-dario-restrepo-2026.vercel.app",
    repoUrl:
      "https://github.com/Sebasrc2702/Galardon-Javier-Dario-Restrepo-2026",
    images: [
      {
        src: "/projects/galardon-jairo-dario-restrepo.png",
        alt: "Captura del sitio oficial Galardón Javier Darío Restrepo 2026",
        caption:
          "«Por información periodística de calidad: El legado se vive, y se cultiva.»",
      },
    ],
  },
];
