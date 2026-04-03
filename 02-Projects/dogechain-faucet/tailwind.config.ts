import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        purple: {
          primary: "#8B5CF6",
        },
        gold: {
          primary: "#F59E0B",
        },
        dark: {
          bg: "#0F0F23",
          surface: "#16213E",
          card: "#1A1A2E",
        }
      },
    },
  },
  plugins: [],
};
export default config;
