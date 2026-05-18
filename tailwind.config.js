/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'brainlag-red': '#8B0000',
        'brainlag-black': '#1a0505',
        'brainlag-crimson': '#DC143C',
        'blood': '#ff0000'
      },
      fontFamily: {
        'mono': ['"Courier New"', 'Courier', 'monospace'],
        'sans': ['Inter', 'sans-serif'],
        'syne': ['Syne', 'sans-serif'],
        'space': ['"Space Grotesk"', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
