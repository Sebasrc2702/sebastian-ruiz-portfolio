import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#09090B",
        surface: "#111114",
        "surface-hover": "#16161B",
        border: "#27272A",
        accent: {
          blue: "#3B82F6",
          emerald: "#10B981",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        mono: ["var(--font-jetbrains-mono)", "ui-monospace", "monospace"],
      },
      backgroundImage: {
        "tech-grid":
          "linear-gradient(to right, rgba(39, 39, 42, 0.25) 1px, transparent 1px), linear-gradient(to bottom, rgba(39, 39, 42, 0.25) 1px, transparent 1px)",
      },
      backgroundSize: {
        "tech-grid": "48px 48px",
      },
    },
  },
  plugins: [],
};

export default config;
