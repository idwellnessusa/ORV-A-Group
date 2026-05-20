/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          black: "#12100e",
          deep: "#0a0908",
          dark: "#0e0d0b",
          mid: "#0c0b09",
          ivory: "#f5f0eb",
          beige: "#c6b7a4",
          gold: "#c6b7a4",
          muted: "#7d7268",
          champagne: "#d4c5b0",
        },
      },
      fontFamily: {
        serif: ["'Cormorant Garamond'", "Georgia", "serif"],
        sans: ["'Outfit'", "'Helvetica Neue'", "sans-serif"],
      },
      letterSpacing: {
        luxury: "0.25em",
        editorial: "0.15em",
      },
      transitionTimingFunction: {
        luxury: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
    },
  },
  plugins: [],
};
