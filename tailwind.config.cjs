/** @type {import('tailwindcss').Config} */
var defaultTheme = require("tailwindcss/defaultTheme");

module.exports = {
  content: ["./src/**/*.{astro,mdx,ts,tsx}"],
  theme: {
    extend: {
      // One dark blue-black everywhere, taken from the bottom of the dive photo.
      colors: { deep: "#0f171c" },
      fontFamily: {
        // System fonts: nothing to download.
        mono: defaultTheme.fontFamily.mono,
      },
    },
  },
  plugins: [],
};
