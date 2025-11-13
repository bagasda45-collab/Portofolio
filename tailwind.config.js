/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{js,html}"],
  theme: {
    extend: {
      colors: {
        primary: "#14b8a6",
        dark: "#0f172a",
      },
    },
  },
  plugins: [],
};
