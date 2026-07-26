import type { Config } from "tailwindcss";

// Design tokens — Kartika Catalog
// Palette: premium white base, single crimson-red accent (not generic pure-red,
// not the common AI terracotta). A "spec sheet" identity: mono type for data,
// geometric display sans for headings, quiet body sans for reading.
const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        base: "rgb(var(--kc-base) / <alpha-value>)",
        surface: "rgb(var(--kc-surface) / <alpha-value>)",
        ink: "rgb(var(--kc-ink) / <alpha-value>)",
        "ink-soft": "rgb(var(--kc-ink-soft) / <alpha-value>)",
        line: "rgb(var(--kc-line) / <alpha-value>)",
        accent: "rgb(var(--kc-accent) / <alpha-value>)",
        "accent-deep": "rgb(var(--kc-accent-deep) / <alpha-value>)",
        "accent-soft": "rgb(var(--kc-accent-soft) / <alpha-value>)",
      },
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        body: ["var(--font-body)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      borderRadius: {
        xl: "1rem",
        "2xl": "1.375rem",
        "3xl": "1.75rem",
      },
      boxShadow: {
        soft: "0 2px 10px -2px rgb(0 0 0 / 0.06), 0 8px 24px -8px rgb(0 0 0 / 0.08)",
        "soft-lg": "0 6px 20px -4px rgb(0 0 0 / 0.08), 0 20px 40px -12px rgb(0 0 0 / 0.10)",
        "accent-glow": "0 8px 24px -8px rgb(var(--kc-accent) / 0.35)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(12px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.5s ease-out both",
        shimmer: "shimmer 1.8s ease-in-out infinite",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};

export default config;
