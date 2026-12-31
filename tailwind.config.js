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
        // Palet hijau (preferensi): 457A4C · 64B37C · 93D486 · DCEFC4
        paper: "#DCEFC4",
        cream: "#F4F9EC",
        ink: "#14211A",
        clay: "#457A4C",
        clayDark: "#35663E",
        amber: "#93D486",
        gold: "#64B37C",
        cobalt: "#143A2B",
        dusk: "#1D3626",
        night: "#0D1A13",
        leaf: "#457A4C",
        leafMid: "#64B37C",
        leafLight: "#93D486",
        mint: "#DCEFC4",
      },
    },
  },
  plugins: [],
};
