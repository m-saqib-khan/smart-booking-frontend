/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', "sans-serif"],
        display: ['"Fraunces"', "serif"],
      },
      colors: {
        brand: {
          50: "#eef6ff",
          100: "#d6e5ff",
          300: "#78a7ff",
          500: "#1f6feb",
          700: "#1647a3",
          900: "#0c1f4f",
        },
        accent: {
          100: "#fff2e8",
          500: "#ff7a3d",
          700: "#cc4f1a",
        },
      },
      boxShadow: {
        luxe: "0 24px 70px rgba(15, 23, 42, 0.15)",
        card: "0 14px 40px rgba(15, 23, 42, 0.08)",
      },
      animation: {
        floatIn: "floatIn 0.45s ease-out",
        pulseGlow: "pulseGlow 2.8s ease-in-out infinite",
      },
      keyframes: {
        floatIn: {
          "0%": { opacity: "0", transform: "translateY(10px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        pulseGlow: {
          "0%,100%": { boxShadow: "0 0 0 0 rgba(255, 122, 61, 0.35)" },
          "50%": { boxShadow: "0 0 0 14px rgba(255, 122, 61, 0)" },
        },
      },
    },
  },
  plugins: [],
};
