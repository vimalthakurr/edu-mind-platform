/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#0f172a",
        primary: "#2563eb",
        violetai: "#7c3aed",
        aqua: "#0891b2"
      },
      boxShadow: {
        soft: "0 18px 45px rgba(15, 23, 42, 0.10)",
        glow: "0 18px 40px rgba(37, 99, 235, 0.22)"
      }
    }
  },
  plugins: []
};
