/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        emerald: {
          DEFAULT: '#123C32',
          light: '#1B5446',
          dark: '#0B2720',
        },
        gold: {
          DEFAULT: '#C6A15B',
          light: '#E3CC9B',
          dark: '#9C7C3E',
        },
        ivory: {
          DEFAULT: '#F8F5EF',
          dark: '#EFE9DC',
        },
        charcoal: {
          DEFAULT: '#242424',
          soft: '#5A5A55',
        },
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 10px 40px -12px rgba(18, 60, 50, 0.18)',
        card: '0 2px 20px -6px rgba(18, 60, 50, 0.15)',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(14px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.7s ease-out both',
        float: 'float 6s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
