/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Cormorant Garamond"', 'serif'],
        body: ['"Jost"', 'sans-serif'],
      },
      colors: {
        obsidian: '#0A0A0A',
        ivory: '#F5F0E8',
        gold: '#C9A96E',
        'gold-light': '#E8D5B0',
        'warm-gray': '#8A8480',
      },
      letterSpacing: {
        'ultra': '0.3em',
        'mega': '0.5em',
      },
    },
  },
  plugins: [],
}