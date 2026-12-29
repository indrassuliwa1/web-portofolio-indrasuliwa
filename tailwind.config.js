/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', "system-ui", "sans-serif"],
        display: ['"Instrument Serif"', "Georgia", "serif"],
        serif: ['"Instrument Serif"', "Georgia", "serif"],
        mono: ['"JetBrains Mono"', "ui-monospace", "monospace"],
      },
      colors: {
        paper: "#F3EDE2",
        cream: "#F7F1E7",
        ink: "#17130F",
        clay: "#D65A3A",
        clayDark: "#B84428",
        amber: "#E8B45A",
        gold: "#D9B36C",
        cobalt: "#132C45",
        dusk: "#2A1A27",
        night: "#0B1220",
      },
    },
  },
  plugins: [],
};
