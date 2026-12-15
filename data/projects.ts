export type ProjectStatus =
  | "En producción"
  | "Completado"
  | "Repositorio público";

export interface ProjectImage {
  /**
   * Ruta pública de la captura real dentro de `public/projects/`
   * (ej. "/projects/sheargrid.png").
   * Mientras no se agregue el archivo, se muestra un contenedor visual limpio listo para anexar la imagen.
   */
  src: string;
  alt: string;
  caption?: string;
}

export interface DsmspConfig {
  /** Endpoint, comando o identificador de integración DSMSP cuando aplique */
  endpointOrCommand: string;
  /** Descripción breve de cómo interviene DSMSP en el flujo del proyecto */
  role?: string;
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
  /** Etiquetas breves de enfoque (sin saturar) */
  highlights: string[];
  /** Enlace directo al sitio web en vivo */
  liveUrl?: string;
  /** Enlace al repositorio en GitHub */
  repoUrl?: string;
  /**
   * Espacio opcional para documentar o conectar la integración con DSMSP
   * una vez se defina el endpoint/comando/parámetro correspondiente.
   */
  dsmsp?: DsmspConfig;
  images: ProjectImage[];
}

/**
 * Fuente única de verdad de los proyectos del portafolio.
 * Para sumar un nuevo proyecto:
 * 1) Guarda su captura en `public/projects/<slug>.png`
 * 2) Agrega un objeto `Project` al final de este arreglo.
 *
 * Nota sobre DSMSP:
 * Si deseas enlazar un endpoint, comando o flujo específico de DSMSP en algún proyecto,
 * completa el campo opcional `dsmsp: { endpointOrCommand: "...", role: "..." }`.
 */
export const PROJECTS: Project[] = [
  {
    slug: "sheargrid",
    title: "ShearGrid",
    tagline:
      "Plataforma web de agendamiento en línea y gestión operativa para negocios de belleza, bienestar y barberías.",
    category: "SaaS Multi-Tenant",
    status: "En producción",
    featured: true,
    year: "2025",
    summary:
      "Plataforma web de agenda en línea donde los clientes reservan directamente desde el enlace único del negocio, reciben confirmación automática por correo y el equipo administra citas, disponibilidad y operación de forma centralizada en la nube.",
    problemSolved:
      "Elimina la fricción de las reservas manuales por mensajería y los cruces de horario en barberías y negocios de belleza o bienestar, centralizando el agendamiento público, las confirmaciones por correo y el control operativo por negocio y rol.",
    architectureHighlights: [
      "Arquitectura multi-tenant con aislamiento lógico estricto por negocio respaldado con Row-Level Security (RLS) en base de datos.",
      "Control de acceso por roles (RBAC de 4 niveles) para separar permisos de propietarios, administradores, profesionales y clientes.",
      "Portal público de reservas con enlace propio por negocio (/[slug]/reservar) y cálculo de disponibilidad en tiempo real.",
      "Confirmaciones transaccionales por correo electrónico con tokens seguros y sincronización bidireccional con Google Calendar.",
      "Despliegue continuo en la nube con estructura modular preparada para escalar nuevos negocios y sedes.",
    ],
    modules: [
      "Agendamiento en línea desde el enlace único del negocio (/[slug]/reservar)",
      "Confirmación automática de citas por correo y sincronización con Google Calendar",
      "Gestión centralizada de agendas, servicios, profesionales y bloqueos de horario",
      "Aislamiento multi-tenant (RLS) y control de accesos por roles (RBAC)",
    ],
    highlights: ["Agenda en Línea", "Multi-Tenant & RBAC", "En Producción"],
    liveUrl: "https://www.sheargrid.com/",
    repoUrl: "https://github.com/Sebasrc2702/ShearGrid",
    // dsmsp: { endpointOrCommand: "[DEFINIR_ENDPOINT_O_COMANDO_DSMSP]", role: "Automatización / flujo DSMSP" },
    images: [
      {
        src: "/projects/sheargrid.png",
        alt: "Captura de ShearGrid — Agendamiento en línea para negocios de belleza, bienestar y barberías",
        caption: "Agendamiento en línea y gestión centralizada — sheargrid.com",
      },
    ],
  },
  {
    slug: "galardon-javier-dario-restrepo-2026",
    title: "Galardón de Periodismo Javier Darío Restrepo 2026",
    tagline:
      "Portal oficial — La Constelación Ética (3 de diciembre) | Sociedad Para Todos & DISNNET Agencia de Prensa.",
    category: "Plataforma Institucional",
    status: "Completado",
    featured: true,
    year: "2026",
    summary:
      "Plataforma web oficial del Galardón de Periodismo Javier Darío Restrepo 2026, enfocada en presentar con claridad la iniciativa, su marco institucional, la memoria histórica del certamen y el acceso estructurado a sus contenidos, pilares y convocatorias.",
    problemSolved:
      "Brinda un espacio institucional confiable, rápido y fácil de recorrer para participantes, jurados y público general, unificando la identidad gráfica oficial, los lineamientos del reconocimiento y el canal de contacto institucional.",
    architectureHighlights: [
      "Sitio web editorial modular estructurado en secciones claras: cabecera oficial, pilares de integridad periodística, archivo histórico y legado.",
      "Generación estática optimizada para tiempos de carga rápidos, lectura fluida en móvil y escritorio, y metadatos SEO/OpenGraph institucionales.",
      "Visor ampliado para la gráfica oficial 2026 y modal interactivo para consultas institucionales y convocatorias.",
      "Despliegue continuo en la nube sincronizado directamente con el repositorio público.",
    ],
    modules: [
      "Presentación institucional y gráfica oficial 2026 («El legado se vive, y se cultiva.»)",
      "Los Tres Pilares del Galardón y lineamientos de integridad periodística",
      "Galería histórica en homenaje al maestro Javier Darío Restrepo",
      "Tribuna Reflexiva, aliados (Sociedad Para Todos · DISNNET) y formulario de contacto",
    ],
    highlights: ["Portal Oficial", "Acceso a Convocatorias", "Alto Rendimiento"],
    liveUrl: "https://galardon-javier-dario-restrepo-2026.vercel.app/",
    repoUrl:
      "https://github.com/Sebasrc2702/Galardon-Javier-Dario-Restrepo-2026",
    // dsmsp: { endpointOrCommand: "[DEFINIR_ENDPOINT_O_COMANDO_DSMSP]", role: "Automatización / flujo DSMSP" },
    images: [
      {
        src: "/projects/galardon-jairo-dario-restrepo.png",
        alt: "Captura del portal oficial Galardón de Periodismo Javier Darío Restrepo 2026",
        caption:
          "Portal oficial — La Constelación Ética (Sociedad Para Todos & DISNNET)",
      },
    ],
  },
];
