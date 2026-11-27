import type { Config } from "tailwindcss";

export default {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#241912",
        bark: "#4b3527",
        paper: "#f7f2eb",
        cream: "#ece2d4",
        sand: "#ece2d4",
        accent: "#a3482c",
        muted: "#64554a",
        line: "#ddd0c1",
      },
      fontFamily: {
        sans: ["var(--font-body)", "Segoe UI", "Arial", "sans-serif"],
        display: ["var(--font-display)", "Georgia", "serif"],
      },
    },
  },
} satisfies Config;
