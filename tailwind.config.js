/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'amazon-blue': '#131921',
        'amazon-light-blue': '#232F3E',
        'amazon-yellow': '#FEBD69',
        'amazon-orange': '#FF9900',
      }
    },
  },
  plugins: [],
}