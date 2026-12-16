/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      // The site's named colours. Each one has a light and a dark value, set in
      // src/index.css, so `text-muted` or `border-line` needs no `dark:` partner.
      colors: {
        primary: "rgb(var(--color-primary) / <alpha-value>)", // main text
        muted: "rgb(var(--color-muted) / <alpha-value>)", // secondary text
        subtle: "rgb(var(--color-subtle) / <alpha-value>)", // dates, counts, labels
        line: "rgb(var(--color-line) / <alpha-value>)", // borders and dividers
      },
    },
  },
  plugins: [],
};
