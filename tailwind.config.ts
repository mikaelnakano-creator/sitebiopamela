import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./data/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        surface: "var(--surface)",
        "sage-light": "var(--sage-light)",
        sage: "var(--sage)",
        "sage-dark": "var(--sage-dark)",
        text: "var(--text)",
        gold: "var(--gold)",
        ivory: "var(--ivory)",
        graphite: "var(--graphite)"
      },
      fontFamily: {
        display: ["var(--font-display)"],
        sans: ["var(--font-body)"]
      },
      boxShadow: {
        soft: "0 18px 45px rgba(56, 55, 53, 0.08)"
      }
    }
  },
  plugins: []
};

export default config;
