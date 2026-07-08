import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        canvas: "var(--canvas)",
        surface: "var(--surface)",
        "surface-2": "var(--surface-2)",
        ink: "var(--ink)",
        slate: "var(--slate)",
        muted: "var(--muted)",
        line: "var(--line)",
        forest: "#1F4D3A",
        gold: "#C8A96A",
        success: "#1F7A52",
        danger: "#B54141",
      },
      fontFamily: {
        sans: ["Geist", "Satoshi", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "ui-monospace", "monospace"],
      },
      boxShadow: {
        soft: "0 20px 60px var(--shadow)",
        card: "0 12px 30px var(--shadow)",
      },
      borderRadius: {
        xl2: "1rem",
        xl3: "1.25rem",
      },
      maxWidth: {
        shell: "1400px",
      },
      backgroundImage: {
        "hero-glow":
          "radial-gradient(circle at top left, var(--glow-1), transparent 35%), radial-gradient(circle at 80% 20%, var(--glow-2), transparent 30%)",
      },
    },
  },
  plugins: [],
};

export default config;
