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
  title: `${PROFILE.name} | Desarrollo de Software, IA y Orquestación de Agentes`,
  description:
    "Portafolio profesional de Sebastian Ruiz Chavarro. Desarrollo de software, desarrollo con inteligencia artificial y orquestación de agentes. Proyectos en producción como ShearGrid y Galardón Javier Darío Restrepo 2026.",
  keywords: [
    "Sebastian Ruiz Chavarro",
    "Desarrollo de Software",
    "Inteligencia Artificial",
    "Orquestación de Agentes",
    "Java",
    "ShearGrid",
    "Next.js",
    "AWS Amplify",
  ],
  authors: [{ name: PROFILE.name, url: PROFILE.links.github }],
  openGraph: {
    title: `${PROFILE.name} | Desarrollo de Software, IA y Orquestación de Agentes`,
    description: PROFILE.headline,
    type: "website",
    locale: "es_CO",
  },
};

export const viewport: Viewport = {
  themeColor: "#08080A",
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
      <body className="min-h-screen bg-[#08080A] font-sans text-zinc-100 antialiased">
        {children}
      </body>
    </html>
  );
}
