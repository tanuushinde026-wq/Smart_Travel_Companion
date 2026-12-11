/** Travel theme lives here once; every page reuses it. */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ocean: { DEFAULT: "#0E7490", dark: "#0B5C73", light: "#E0F2F7" },
        sunset: { DEFAULT: "#F97316", light: "#FFEDD5" },
        sand: "#FFF7ED",
        ink: "#1F2933",
        palm: "#16A34A",
        alert: "#DC2626",
      },
      fontFamily: {
        sans: ["Nunito", "system-ui", "sans-serif"],
        script: ["Caveat", "cursive"],
      },
      borderRadius: { xl2: "1.25rem" },
      boxShadow: { card: "0 10px 30px -12px rgba(14,116,144,.35)" },
    },
  },
  plugins: [],
};
