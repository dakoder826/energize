/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        gray: {
          50: "#f9fafb",
          100: "#f3f4f6",
          200: "#e5e7eb",
          300: "#d1d5db",
          400: "#9ca3af",
          500: "#6b7280",
          600: "#4b5563",
          700: "#374151",
          800: "#1f2937",
          900: "#111827",
        },
      },
      fontFamily: {
        sans: ["Inter var", "system-ui", "-apple-system", "sans-serif"],
        energy: ["Unbounded", "sans-serif"], // Option 1
      },
      animation: {
        "gentle-float": "gentle-float 8s ease-in-out infinite",
        "gentle-float-delayed": "gentle-float 8s ease-in-out 4s infinite",
        "subtle-drift": "subtle-drift 20s ease-in-out infinite",
      },
      keyframes: {
        "gentle-float": {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-20px)" },
        },
        "subtle-drift": {
          "0%, 100%": { transform: "scale(1) rotate(0deg)" },
          "50%": { transform: "scale(1.05) rotate(1deg)" },
        },
      },
    },
  },
  plugins: [],
};
