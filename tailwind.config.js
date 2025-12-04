/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class', // Bật dark mode bằng class 'dark'
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        inter: ['Inter', 'sans-serif'],
      },
      // Thêm utility cho nền dot grid
      backgroundImage: {
        'dot-grid-dark': 'radial-gradient(#374151 1px, transparent 0)',
        'dot-grid': 'radial-gradient(#d1d5db 1px, transparent 0)',
      }
    },
  },
  plugins: [],
}