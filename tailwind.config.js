/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        "theme-light-yellow": "#FDE88D",
        "theme-yellow": "#FCE552",
        "theme-dark-yellow": "#F7D63D",
        "theme-orange": "#F7BB08",
        "theme-dark-orange": "#F58200",
      },
    },
  },
  plugins: [],
};
