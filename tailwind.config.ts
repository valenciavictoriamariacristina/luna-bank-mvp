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
        night: "#07111f",
        "night-2": "#102033",
        moon: "#f4f7fb",
        gold: "#c9a45c",
        mist: "#8294ad",
        ivory: "#fbfaf6",
        teal: "#0f766e",
        ink: "#162033"
      },
      boxShadow: {
        lunar: "0 24px 70px rgba(7, 17, 31, 0.22)",
        premium: "0 18px 48px rgba(16, 32, 51, 0.12)"
      }
    }
  },
  plugins: []
};

export default config;
