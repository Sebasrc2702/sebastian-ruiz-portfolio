import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { PROFILE } from "@/data/profile";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${PROFILE.name} | Desarrollo de Software, Ciberseguridad y Cloud`,
  description:
    "Portafolio profesional de Sebastian Ruiz Chavarro — Tecnólogo en Análisis y Desarrollo de Software (SENA) y Estudiante de Etapa Final de Ingeniería de Software (UNIMINUTO). Desarrollo de Software, Ciberseguridad, Cloud y Contenedores.",
  keywords: [
    "Sebastian Ruiz Chavarro",
    "Desarrollo de Software",
    "Ciberseguridad",
    "Cloud",
    "Docker",
    "Orca",
    "Linux",
    "AWS Amplify",
    "ShearGrid",
  ],
  authors: [{ name: PROFILE.name, url: PROFILE.links.github }],
  openGraph: {
    title: `${PROFILE.name} | Desarrollo de Software, Ciberseguridad y Cloud`,
    description: PROFILE.bio,
    type: "website",
    locale: "es_CO",
  },
};

export const viewport: Viewport = {
  themeColor: "#09090B",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${inter.variable} ${jetbrainsMono.variable} dark`}
    >
      <body className="min-h-screen bg-[#09090B] font-sans text-zinc-100 antialiased">
        {children}
      </body>
    </html>
  );
}
