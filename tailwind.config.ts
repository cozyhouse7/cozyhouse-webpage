import type { Config } from "tailwindcss";

// Mirrors the DESIGN.md tokens defined as CSS variables in src/app/globals.css.
export default {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#171a20",
        onyx: "#171a20",
        charcoal: "#393c41",
        steel: "#5c5e62",
        muted: "#5c5e62",
        "off-white": "#eeeeee",
        card: "#f4f4f4",
        parchment: "#e5e3df",
        line: "#cccccc",
        blue: "#3e6ae1",
        accent: "#3e6ae1",
        beige: "var(--beige)",
        "brown-dark": "var(--brown-dark)",
      },
      borderRadius: { DEFAULT: "4px", card: "8px" },
      fontFamily: {
        sans: ["var(--font-body)", "Segoe UI", "system-ui", "sans-serif"],
        display: ["var(--font-body)", "Segoe UI", "system-ui", "sans-serif"],
      },
    },
  },
} satisfies Config;
