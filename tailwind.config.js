/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', "system-ui", "sans-serif"],
        serif: ['"Cormorant Garamond"', "Georgia", "serif"],
        heading: ['"Cormorant Garamond"', "Georgia", "serif"],
        mono: ['"JetBrains Mono"', "monospace"],
      },
      colors: {
        parchment: "#F6F0E6",
        beige: "#EFE7DA",
        sand: "#DFD3C0",
        walnut: "#4A3425",
        espresso: "#241912",
        oak: "#8C6548",
        slateBlue: "#4B6478",
        mutedBlue: "#6E8898",
        terracotta: "#9E4B3B",
        brass: "#C49A52",
      },
    },
  },
  plugins: [],
};
