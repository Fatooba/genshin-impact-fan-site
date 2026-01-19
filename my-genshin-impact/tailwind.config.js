/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",            // Needed for Vite projects
    "./src/**/*.{js,ts,jsx,tsx}" // Scan all JS/TS/React files
  ],
  theme: {
    extend: {
      fontFamily: {
      cinzel: ['Cinzel', 'serif'],
      poppins: ['Poppins', 'sans-serif'],
    },
    },
  },
  plugins: [],
}

