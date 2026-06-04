/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Identité SUNU RECYCLE
        forest: {
          50: '#eef6ee',
          100: '#d6ead7',
          200: '#aed5b0',
          300: '#7fbb83',
          400: '#4e9d56',
          500: '#2e7d36',
          600: '#1B5E20', // vert primaire
          700: '#164f1b',
          800: '#103a14',
          900: '#0a2710',
        },
        gold: {
          50: '#fff8e6',
          100: '#ffedb8',
          200: '#ffe085',
          300: '#ffd24d',
          400: '#FFC107', // or accent
          500: '#e0a800',
          600: '#b88600',
        },
        sand: '#FAF8F2', // blanc cassé fond
      },
      fontFamily: {
        sans: ['Poppins', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 4px 20px -4px rgba(27, 94, 32, 0.12)',
        'card-hover': '0 8px 30px -6px rgba(27, 94, 32, 0.20)',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.6s ease-out both',
      },
    },
  },
  plugins: [],
}
