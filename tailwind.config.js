/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  // JS is included because cards, header and footer are rendered from scripts
  content: ["./*.html", "./assets/js/**/*.js"],
  theme: {
    extend: {
      colors: {
        paper: "rgb(var(--paper) / <alpha-value>)",
        ink: "rgb(var(--ink) / <alpha-value>)",
        marigold: "#F5A800"
      },
      fontFamily: {
        display: ['"Cabinet Grotesk"', "system-ui", "sans-serif"],
        sans: ['"General Sans"', "system-ui", "sans-serif"]
      }
    }
  },
  plugins: []
};
