import type { Config } from "tailwindcss";

// Mirrors the DESIGN.md tokens defined as CSS variables in src/app/globals.css.
export default {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#261b07",
        espresso: "#261b07",
        bark: "#61594a",
        muted: "#756e62",
        cream: "#f8f7f5",
        paper: "#ffffff",
        linen: "#e3dfd5",
        stone: "#d5d2cd",
        amber: "#f9a600",
        gold: "#e89b01",
        honey: "#f8da9d",
        accent: "#e89b01",
        line: "#e3dfd5",
      },
      borderRadius: { DEFAULT: "8px", badge: "4px" },
      fontFamily: {
        sans: ["var(--font-body)", "Segoe UI", "system-ui", "sans-serif"],
        display: ["var(--font-body)", "Segoe UI", "system-ui", "sans-serif"],
      },
    },
  },
} satisfies Config;
