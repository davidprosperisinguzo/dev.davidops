import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./react/src/**/*.{js,ts,jsx,tsx,mdx}",
    "./react/index.html",
    "./react/blog/index.html",
    "./react/404.html",
  ],
  theme: {
    extend: {
      colors: {
        bg: "var(--bg)",
        panel: "var(--panel)",
        "panel-border": "var(--panel-border)",
        text: "var(--text)",
        "text-muted": "var(--text-muted)",
        teal: "var(--teal)",
        "teal-dim": "var(--teal-dim)",
        "panel-raised": "var(--panel-raised)",
        "teal-wash": "var(--teal-wash)",
        "teal-line": "var(--teal-line)",
        hairline: "var(--hairline)",
        "focus-ring": "var(--focus-ring)",
        "on-teal": "var(--on-teal)",
      },
      fontFamily: {
        display: ["var(--font-display)"],
        mono: ["var(--font-mono)"],
      },
      fontSize: {
        base: ["var(--text-base)", { lineHeight: "var(--leading)" }],
        sm: ["var(--text-sm)", { lineHeight: "var(--leading)" }],
        xs: ["var(--text-xs)", { lineHeight: "var(--leading)" }],
      },
      spacing: {
        "page-x": "var(--space-page-x)",
        "page-y": "var(--space-page-y)",
        section: "var(--space-section)",
        stack: "var(--space-stack)",
      },
      borderRadius: {
        sm: "var(--radius-sm)",
        md: "var(--radius-md)",
        lg: "var(--radius-lg)",
      },
      boxShadow: {
        DEFAULT: "var(--shadow)",
      },
      transitionDuration: {
        fast: "var(--duration-fast)",
        normal: "var(--duration-normal)",
      },
      transitionTimingFunction: {
        "ease-out": "var(--ease-out)",
      },
      maxWidth: {
        content: "var(--content-max)",
        prose: "var(--prose-max)",
      },
      height: {
        nav: "var(--nav-height)",
      },
      minHeight: {
        touch: "var(--touch-min)",
      },
      letterSpacing: {
        label: "var(--tracking-label)",
      },
      animation: {
        "dot-pulse": "dot-pulse 2.4s var(--ease-out) infinite",
        "cursor-blink": "cursor-blink 1.15s steps(2, start) infinite",
      },
      keyframes: {
        "dot-pulse": {
          "0%": { transform: "scale(1)", opacity: "0.55" },
          "70%, 100%": { transform: "scale(2.6)", opacity: "0" },
        },
        "cursor-blink": {
          to: { visibility: "hidden" },
        },
      },
    },
  },
  plugins: [],
};

export default config;