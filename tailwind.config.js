module.exports = {
  content: ["./public/index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: {
          950: "#0c1220",
          900: "#121a2b",
          800: "#1b263b",
          700: "#2a3854",
        },
        paper: {
          50: "#f6f3ec",
          100: "#efeae0",
          200: "#e4ddd0",
        },
        copper: {
          400: "#d08a4c",
          500: "#c4783a",
          600: "#a8622c",
        },
      },
      fontFamily: {
        sans: ['"IBM Plex Sans"', "ui-sans-serif", "system-ui", "sans-serif"],
        serif: ['"Newsreader"', "ui-serif", "Georgia", "serif"],
      },
      boxShadow: {
        card: "0 1px 0 rgba(12, 18, 32, 0.04), 0 12px 32px rgba(12, 18, 32, 0.06)",
      },
    },
  },
  plugins: [],
};
