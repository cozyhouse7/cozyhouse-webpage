import type { Config } from "tailwindcss";

export default {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#2b211c",
        paper: "#f8f3ed",
        cream: "#f2e8dd",
        accent: "#963f2a",
        muted: "#685b52",
        line: "#e8ddd3",
      },
      fontFamily: {
        sans: ["DM Sans", "Arial", "sans-serif"],
        display: ["Manrope", "Arial", "sans-serif"],
      },
    },
  },
} satisfies Config;
