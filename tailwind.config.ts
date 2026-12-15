import type { Config } from "tailwindcss";
const config: Config = {
  darkMode: "class",
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        arena: {
          purple: "#6D28D9", orange: "#FF6B35", gold: "#FFD166",
          mint: "#2DD4BF", midnight: "#151126", lavender: "#F7F5FF",
        },
      },
      fontFamily: {
        heading: ["Outfit", "sans-serif"],
        body: ["Nunito Sans", "sans-serif"],
        mono: ["Space Mono", "monospace"],
      },
    },
  },
  plugins: [],
};
export default config;
