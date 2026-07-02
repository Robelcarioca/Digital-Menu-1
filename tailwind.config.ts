import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        serif: ["Cormorant Garamond", "Georgia", "serif"]
      },
      colors: {
        bagay: {
          red: "#a51624",
          wine: "#65121c",
          blush: "#fff3f4",
          ink: "#21191a",
          marble: "#f8f5f1",
          gold: "#c79b4b"
        }
      },
      boxShadow: {
        luxury: "0 18px 50px rgba(60, 36, 35, 0.12)"
      },
      backgroundImage: {
        marble:
          "radial-gradient(circle at 20% 10%, rgba(255,255,255,.95), transparent 34%), radial-gradient(circle at 82% 8%, rgba(165,22,36,.08), transparent 24%), linear-gradient(135deg, rgba(255,255,255,.92), rgba(244,239,232,.92))"
      }
    }
  },
  plugins: []
};

export default config;
