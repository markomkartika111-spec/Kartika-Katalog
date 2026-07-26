@tailwind base;
@tailwind components;
@tailwind utilities;

:root {
  /* Swap these for next/font (local or google) once brand fonts are finalized */
  --font-display: "Plus Jakarta Sans", ui-sans-serif, system-ui, -apple-system, sans-serif;
  --font-body: "Inter", ui-sans-serif, system-ui, -apple-system, sans-serif;
  --font-mono: "JetBrains Mono", ui-monospace, "SFMono-Regular", Menlo, monospace;

  --kc-base: 255 255 255;
  --kc-surface: 248 248 249;
  --kc-ink: 23 24 28;
  --kc-ink-soft: 90 93 102;
  --kc-line: 231 231 234;
  --kc-accent: 225 29 51;      /* signature crimson */
  --kc-accent-deep: 159 18 36;
  --kc-accent-soft: 253 234 236;
}

.dark {
  --kc-base: 14 15 18;
  --kc-surface: 23 24 28;
  --kc-ink: 242 242 243;
  --kc-ink-soft: 163 166 175;
  --kc-line: 38 39 44;
  --kc-accent: 235 60 80;
  --kc-accent-deep: 255 120 135;
  --kc-accent-soft: 46 22 26;
}

@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}

html {
  scroll-behavior: smooth;
}

body {
  background-color: rgb(var(--kc-base));
  color: rgb(var(--kc-ink));
}

/* Signature: faint "circuit trace" backdrop used behind hero / section dividers.
   Reinforces the gadget/PCB motif without being loud — 1 signature move, used sparingly. */
.circuit-trace {
  background-image:
    radial-gradient(circle at 1px 1px, rgb(var(--kc-accent) / 0.14) 1px, transparent 0),
    linear-gradient(rgb(var(--kc-line) / 0.6) 1px, transparent 1px),
    linear-gradient(90deg, rgb(var(--kc-line) / 0.6) 1px, transparent 1px);
  background-size: 28px 28px, 28px 28px, 28px 28px;
}

/* Monospace "spec strip" chip — the recurring signature detail on product cards */
.spec-chip {
  font-family: var(--font-mono), monospace;
  letter-spacing: -0.01em;
}

/* Visible keyboard focus ring, kept consistent across custom components */
.focus-ring {
  outline: none;
}
.focus-ring:focus-visible {
  outline: 2px solid rgb(var(--kc-accent));
  outline-offset: 2px;
  border-radius: 0.5rem;
}

/* Skeleton shimmer */
.skeleton {
  background: linear-gradient(
    90deg,
    rgb(var(--kc-line) / 0.5) 25%,
    rgb(var(--kc-line) / 0.9) 37%,
    rgb(var(--kc-line) / 0.5) 63%
  );
  background-size: 400% 100%;
}

/* Utility: line clamp fallback (Tailwind line-clamp plugin not included) */
.line-clamp-1 { display: -webkit-box; -webkit-line-clamp: 1; -webkit-box-orient: vertical; overflow: hidden; }
.line-clamp-2 { display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
.line-clamp-3 { display: -webkit-box; -webkit-line-clamp: 3; -webkit-box-orient: vertical; overflow: hidden; }
