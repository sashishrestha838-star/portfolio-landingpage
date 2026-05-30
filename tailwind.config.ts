import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          charcoal: "#3f3d3b",
          ink: "#201f1e",
          soft: "#f6f5f2",
          line: "#e7e2dc",
          gold: "#b58b46",
        },
      },
      boxShadow: {
        soft: "0 24px 70px rgba(63, 61, 59, 0.10)",
      },
    },
  },
  plugins: [],
};

export default config;
