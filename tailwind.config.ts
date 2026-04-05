import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        forest: {
          50:  '#f0f7f3',
          100: '#d8ede1',
          200: '#b3dac5',
          300: '#80bfa0',
          400: '#4d9e78',
          500: '#2D5F3C',
          600: '#265234',
          700: '#1e422a',
          800: '#173320',
          900: '#112718',
        },
        cream: {
          50:  '#fdfcf9',
          100: '#F5F0E8',
          200: '#EDE6D6',
          300: '#E0D5C0',
          400: '#CFBFA1',
        },
        gold: {
          200: '#E8D090',
          300: '#D4B870',
          400: '#C4A35A',
          500: '#A8893A',
          600: '#8B6E22',
        },
        charcoal: '#2C2C2C',
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        tc:   ['var(--font-noto)', 'system-ui', 'sans-serif'],
      },
      animation: {
        'light-ray':  'lightRay 7s ease-in-out infinite',
        'float':      'float 9s ease-in-out infinite',
        'fade-up':    'fadeUp 0.7s ease-out forwards',
        'glow':       'glow 4s ease-in-out infinite',
      },
      keyframes: {
        lightRay: {
          '0%, 100%': { opacity: '0.15', transform: 'scaleX(0.9) skewX(-2deg)' },
          '50%':      { opacity: '0.45', transform: 'scaleX(1.1) skewX(2deg)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%':      { transform: 'translateY(-16px)' },
        },
        fadeUp: {
          from: { opacity: '0', transform: 'translateY(28px)' },
          to:   { opacity: '1', transform: 'translateY(0)' },
        },
        glow: {
          '0%, 100%': { boxShadow: '0 0 20px rgba(196,163,90,0.2)' },
          '50%':      { boxShadow: '0 0 40px rgba(196,163,90,0.5)' },
        },
      },
    },
  },
  plugins: [],
}

export default config
