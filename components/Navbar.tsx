"use client";

import { useState } from "react";
import Link from "next/link";
import { Mail, Menu, X } from "lucide-react";
import { PROFILE } from "@/data/profile";

const NAV_ITEMS = [
  { href: "#perfil", label: "Inicio" },
  { href: "#proyectos", label: "Proyectos" },
  { href: "#enfoque", label: "Enfoque" },
  { href: "#contacto", label: "Contacto" },
];

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-zinc-200/90 bg-white/95 text-zinc-900 shadow-[0_1px_12px_rgba(0,0,0,0.06)] backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="#perfil"
          className="group inline-flex items-center gap-3 focus:outline-none"
        >
          <span className="relative h-9 w-9 overflow-hidden rounded-full border border-zinc-200 bg-zinc-100 ring-2 ring-transparent transition-all duration-200 group-hover:ring-blue-500/30">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={PROFILE.avatarUrl}
              alt={PROFILE.name}
              className="h-full w-full object-cover"
            />
          </span>
          <span className="flex flex-col leading-tight">
            <span className="text-sm font-semibold tracking-tight text-zinc-950">
              {PROFILE.shortName}
            </span>
            <span className="text-xs text-zinc-500">
              Software · IA · Agentes
            </span>
          </span>
        </Link>

        <nav
          aria-label="Navegación principal"
          className="hidden items-center gap-1 md:flex"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-lg px-3.5 py-2 text-sm font-medium text-zinc-600 transition-colors hover:bg-zinc-100 hover:text-zinc-950"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={`mailto:${PROFILE.links.email}`}
            className="inline-flex items-center gap-1.5 rounded-lg bg-zinc-950 px-3.5 py-2 text-xs font-medium text-white shadow-sm transition-all hover:bg-[#3B82F6] sm:text-sm"
          >
            <Mail className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Contactar</span>
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={menuOpen}
            className="inline-flex items-center justify-center rounded-lg border border-zinc-200 p-2 text-zinc-700 transition-colors hover:bg-zinc-100 md:hidden"
          >
            {menuOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          aria-label="Navegación móvil"
          className="border-t border-zinc-200 bg-white px-4 py-3 md:hidden"
        >
          <div className="flex flex-col space-y-1">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-100 hover:text-zinc-950"
              >
                {item.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
