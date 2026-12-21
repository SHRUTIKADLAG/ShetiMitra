/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        forest: {
          DEFAULT: '#123D2A',
          light: '#1A5238',
          lighter: '#256B4B',
          dark: '#0C2A1D',
        },
        primary: {
          DEFAULT: '#228B52',
          dark: '#1B7043',
          light: '#3DA968',
        },
        leaf: {
          DEFAULT: '#79B95A',
          light: '#9CCB83',
          dark: '#639E47',
        },
        cream: {
          DEFAULT: '#F8F7F0',
          dark: '#EFEDDF',
        },
        ink: {
          DEFAULT: '#1E3025',
          soft: '#3E5247',
          muted: '#647A6E',
        },
      },
      fontFamily: {
        sans: ['Inter', 'Noto Sans', 'system-ui', 'sans-serif'],
        display: ['Poppins', 'Inter', 'system-ui', 'sans-serif'],
        marathi: ['Noto Sans Devanagari', 'Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 2px 16px -4px rgba(18, 61, 42, 0.12)',
        cardHover: '0 12px 32px -8px rgba(18, 61, 42, 0.22)',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.6s ease-out both',
        'fade-in': 'fade-in 0.5s ease-out both',
      },
    },
  },
  plugins: [],
};
