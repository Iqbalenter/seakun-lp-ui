/** @type {import('tailwindcss').Config} */

import typography from "@tailwindcss/typography";
const plugin = require("tailwindcss/plugin");

export default {
  content: [
    "./components/**/*.{js,vue,ts}",
    "./layouts/**/*.vue",
    "./pages/**/*.vue",
    "./plugins/**/*.{js,ts}",
    "./app.vue",
    "./error.vue",
  ],
  corePlugins: {
    container: false,
  },
  plugins: [
    plugin(function ({ addComponents }) {
      typography({
        // other typography options...
      }),
        addComponents({
          ".container": {
            width: "100%",
            marginLeft: "auto",
            marginRight: "auto",
            maxWidth: "640px",
            paddingLeft: "1.25rem",
            paddingRight: "1.25rem",
            "@screen md": {
              maxWidth: "768px",
              paddingLeft: "2rem",
              paddingRight: "2rem",
            },
            "@screen lg": {
              maxWidth: "1024px",
              paddingLeft: "2.25rem",
              paddingRight: "2.25rem",
            },
            "@screen xl": {
              maxWidth: "1440px",
              paddingLeft: "10rem",
              paddingRight: "10rem",
            },
          },
        });
    }),
  ],
  theme: {
    extend: {
      fontFamily: {
        main: ["DM Sans", "sans-serif"],
        title: ["Nunito Sans", "sans-serif"],
        config: ["Config Rounded", "sans-serif"],
      },
      colors: {
        primary: "#08A081",
        "text-dark": "#2D2D2D",
        date: "#66738F",
        mono: "#A0A3BD",
      },
    },
  },
};
