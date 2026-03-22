/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ipl: {
          blue: '#1D3D8D',
          'light-blue': '#5091CD',
          orange: '#FF6B35',
          gold: '#D4AF37',
        },
        dark: {
          DEFAULT: '#0A0E1A',
          card: '#121828',
          elevated: '#1A2135',
        },
      },
      fontFamily: {
        display: ['Syne', 'sans-serif'],
        body: ['Outfit', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
