/** @type {import("tailwindcss").Config} */
module.exports = {
  darkMode: ["class"],
  content: [
    "./App.{js,jsx,ts,tsx}",
    "./index.js",
    "./screens/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}",
    "./constants/**/*.{js,jsx,ts,tsx}",
    "./utils/**/*.{js,jsx,ts,tsx}",
  ],
  presets: [],
  theme: {
    extend: {
      colors: {
        neon: {
          DEFAULT: "#2AFA82",
          muted: "#1EC664",
          dim: "rgba(42, 250, 130, 0.12)",
          glow: "rgba(42, 250, 130, 0.35)",
        },
        ink: "#050505",
      },
      fontFamily: {
        display: ["System"],
      },
    },
  },
  plugins: [],
};
