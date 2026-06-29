import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          50: "#eef4fb",
          100: "#d9e8f5",
          700: "#173c63",
          800: "#102f4f",
          900: "#0a2340",
          950: "#061829"
        },
        forest: {
          50: "#edf7f1",
          100: "#d5ecdc",
          600: "#2f7d4c",
          700: "#23643d",
          800: "#1c5033"
        }
      },
      boxShadow: {
        soft: "0 18px 60px rgba(6, 24, 41, 0.12)"
      }
    }
  },
  plugins: []
};

export default config;
