import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{ts,tsx}",
    "./src/components/**/*.{ts,tsx}",
    "./src/content/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Cartographic blue-green + warm paper palette.
        paper: "#F6F5F1",
        "paper-2": "#EFEDE6",
        ink: "#14201C",
        "ink-soft": "#33433D",
        muted: "#6C766F",
        line: "#DCD9CF",
        "line-dark": "#2C3A34",
        accent: "#0E5C54", // deep petrol teal (blue-green resilience)
        "accent-soft": "#1C7A70",
        clay: "#B26B3E", // cartographic earth (used sparingly)
      },
      fontFamily: {
        serif: ["var(--font-fraunces)", "Georgia", "serif"],
        sans: ["var(--font-hanken)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      letterSpacing: {
        tightest: "-0.04em",
        label: "0.18em",
      },
      maxWidth: {
        content: "1240px",
        prose: "68ch",
      },
      transitionTimingFunction: {
        smooth: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(14px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.8s cubic-bezier(0.22,1,0.36,1) forwards",
      },
    },
  },
  plugins: [],
};

export default config;
