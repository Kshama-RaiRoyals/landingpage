/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
       screens: {
    "4xl": "2560px",
  },
    },
  },
  plugins: [],
};

