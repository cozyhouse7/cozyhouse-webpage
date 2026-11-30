import type { Config } from "tailwindcss";

// Mirrors the DESIGN.md tokens defined as CSS variables in src/app/globals.css.
export default {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#26251e",
        parchment: "#f7f7f4",
        bone: "#f2f1ed",
        paper: "#f2f1ed",
        linen: "#e6e5e0",
        cream: "#e6e5e0",
        stone: "#cdcdc9",
        ash: "#7a7974",
        muted: "#66655f",
        accent: "#f54e00",
        ember: "#f54e00",
        amber: "#c08532",
        line: "#dcdbd6",
      },
      borderRadius: { DEFAULT: "4px" },
      fontFamily: {
        sans: ["var(--font-body)", "Segoe UI", "system-ui", "sans-serif"],
        display: ["var(--font-body)", "Segoe UI", "system-ui", "sans-serif"],
        serif: ["var(--font-serif)", "Iowan Old Style", "Palatino Linotype", "Georgia", "serif"],
      },
    },
  },
} satisfies Config;
