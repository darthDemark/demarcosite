import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Monochrome system — grayscale only, no accent colors.
        bg: "#F5F5F5",
        surface: "#EAEAEA",
        "gray-light": "#D6D6D6",
        "gray-medium": "#B5B5B5",
        "gray-dark": "#1E1E1E",
        ink: "#000000",
        inverse: "#FFFFFF",
      },
      fontFamily: {
        display: ["var(--font-anton)", "Anton", "Oswald", "sans-serif"],
        condensed: ["var(--font-oswald)", "Oswald", "sans-serif"],
        sans: ["var(--font-inter)", "Inter", "system-ui", "sans-serif"],
      },
      fontSize: {
        hero: ["clamp(3.5rem, 12vw, 7.5rem)", { lineHeight: "0.92", letterSpacing: "-0.01em" }],
        display: ["clamp(2.75rem, 8vw, 4.5rem)", { lineHeight: "0.95" }],
        section: ["clamp(2rem, 5vw, 3.25rem)", { lineHeight: "1" }],
      },
      maxWidth: {
        shell: "1320px",
      },
      transitionTimingFunction: {
        smooth: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
      boxShadow: {
        pill: "0 10px 30px -12px rgba(0,0,0,0.45)",
        soft: "0 24px 60px -28px rgba(0,0,0,0.35)",
      },
    },
  },
  plugins: [],
};

export default config;
