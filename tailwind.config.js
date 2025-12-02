/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#FE7710',
          50: '#FFF3E8',
          100: '#FFE4CC',
          200: '#FFC999',
          300: '#FFAE66',
          400: '#FF9333',
          500: '#FE7710',
          600: '#CC5F0D',
          700: '#99470A',
          800: '#663006',
          900: '#331803',
        },
        dark: {
          DEFAULT: '#030216',
          50: '#1a1830',
          100: '#15132a',
          200: '#100e24',
          300: '#0b091e',
          400: '#060418',
          500: '#030216',
          600: '#020112',
          700: '#01010e',
          800: '#01000a',
          900: '#000006',
        },
        surface: {
          DEFAULT: '#0a0820',
          light: '#12102e',
          lighter: '#1a183c',
        }
      },
      fontFamily: {
        sans: ['"Google Sans Flex"', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        'xs': ['0.75rem', { lineHeight: '1rem' }],
        'sm': ['0.875rem', { lineHeight: '1.25rem' }],
        'base': ['1rem', { lineHeight: '1.5rem' }],
        'lg': ['1.125rem', { lineHeight: '1.75rem' }],
        'xl': ['1.25rem', { lineHeight: '1.75rem' }],
        '2xl': ['1.5rem', { lineHeight: '2rem' }],
        '3xl': ['1.875rem', { lineHeight: '2.25rem' }],
      },
      borderRadius: {
        'lg': '0.75rem',
        'xl': '1rem',
        '2xl': '1.25rem',
      },
      boxShadow: {
        'glow': '0 0 20px rgba(254, 119, 16, 0.15)',
        'glow-lg': '0 0 40px rgba(254, 119, 16, 0.2)',
      },
      animation: {
        'fade-in': 'fadeIn 0.2s ease-out',
        'slide-in': 'slideIn 0.2s ease-out',
        'slide-up': 'slideUp 0.2s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideIn: {
          '0%': { opacity: '0', transform: 'translateX(-10px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}
