/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        olive: {
          DEFAULT: "#6B7A52",
          dark: "#556041",
          light: "#8a9a6b",
        },
        terracotta: {
          DEFAULT: "#C9784A",
          dark: "#a8633c",
          light: "#d9956d",
        },
        cream: {
          DEFAULT: "#F6F1E9",
          dark: "#ede5d5",
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
