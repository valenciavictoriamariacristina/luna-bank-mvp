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
        night: "#081225",
        "night-2": "#101f3a",
        moon: "#eef4ff",
        gold: "#d7b56d",
        mist: "#8fa3c7"
      },
      boxShadow: {
        lunar: "0 24px 70px rgba(8, 18, 37, 0.22)"
      }
    }
  },
  plugins: []
};

export default config;
