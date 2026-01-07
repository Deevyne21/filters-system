module.exports = {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#0ea5a4",
        secondary: "#6366f1",
        accent: "#f97316",
        bg: "#f8fafc",
      },
      fontFamily: {
        heading: ["Poppins", "system-ui", "sans-serif"],
        body: ["Inter", "system-ui", "sans-serif"],
      },

      borderRadius: {
        xl: "1rem",
      },
    },
  },
  plugins: [],
};
