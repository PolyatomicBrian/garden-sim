/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        earth: {
          50: '#faf7f2',
          100: '#f3ede2',
          200: '#e6d9c5',
          300: '#d4c09d',
          400: '#c2a474',
          500: '#b59259',
          600: '#a9844f',
          700: '#8e6b44',
          800: '#73573c',
          900: '#5e4832',
        },
        plant: {
          50: '#f0fdf4',
          100: '#dcfce7',
          200: '#bbf7d0',
          300: '#86efac',
          400: '#4ade80',
          500: '#22c55e',
          600: '#16a34a',
          700: '#15803d',
          800: '#166534',
          900: '#14532d',
        },
      },
      animation: {
        'grow': 'grow 2s ease-in-out',
        'sparkle': 'sparkle 1.5s ease-in-out infinite',
        'water-drop': 'water-drop 0.8s ease-out',
      },
      keyframes: {
        grow: {
          '0%': { transform: 'scale(0.9)', opacity: '0.8' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        sparkle: {
          '0%, 100%': { opacity: '0.4', transform: 'scale(0.8)' },
          '50%': { opacity: '1', transform: 'scale(1.2)' },
        },
        'water-drop': {
          '0%': { transform: 'translateY(-10px)', opacity: '0' },
          '50%': { opacity: '1' },
          '100%': { transform: 'translateY(0)', opacity: '0' },
        },
      },
    },
  },
  plugins: [],
}