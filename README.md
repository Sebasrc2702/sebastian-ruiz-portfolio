# Portafolio — Sebastian Ruiz Chavarro

Portafolio profesional construido con **Next.js (App Router)**, **TypeScript** y **Tailwind CSS**, orientado a ingeniería backend, arquitectura de sistemas y despliegue estándar SSR/SSG en **AWS Amplify**.

## Desarrollo local

```bash
npm install
npm run dev
```

Abre `http://localhost:3000` en tu navegador.

## Cómo personalizar y escalar

1. **Actualizar enlaces personales (LinkedIn y Correo):**
   Edita `PROFILE.links` en `data/profile.ts`.
2. **Agregar nuevos proyectos sin modificar componentes:**
   Añade un nuevo objeto `Project` al arreglo `PROJECTS` en `data/projects.ts`.
   - La cuadrícula escala automáticamente de **2 columnas** (2 proyectos) a **3 columnas** (3 o más proyectos).
   - Los filtros por categoría y tecnología se generan dinámicamente.
3. **Agregar capturas de pantalla o diagramas de arquitectura:**
   Guarda tus imágenes en `public/images/projects/` y agrega su ruta en `images[].src` (por ejemplo: `"/images/projects/sheargrid-dashboard.png"`). Mientras no exista `src`, se muestra automáticamente un preview técnico limpio.

## Despliegue en AWS Amplify

El proyecto incluye `amplify.yml` y configuración estándar de Next.js en `next.config.ts` sin flags experimentales:

1. Conecta este repositorio en **AWS Amplify Hosting**.
2. Amplify detectará Next.js SSR/SSG y `amplify.yml` automáticamente.
3. Ejecuta el deploy desde la rama principal.
