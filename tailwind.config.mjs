/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        'delft': {
          DEFAULT: '#3A405A',
          light: '#4B526F',
          lighter: '#5D6584',
          lightest: '#6F7799',
          dark: '#2D3247',
          darker: '#1F2334',
          darkest: '#121521'
        },
        'champagne': {
          DEFAULT: '#F9DEC9',
          light: '#FAE5D4',
          lighter: '#FCECDF',
          lightest: '#FDF3EA',
          dark: '#F7D7BE',
          darker: '#F5D0B3',
          darkest: '#F3C9A8'
        },
        'charcoal': '#36454F',
        'navy': '#2A3B4C',
        'primary': {
          50: '#4B526F',
          100: '#3A405A',
          200: '#2D3247',
          300: '#1F2334',
          400: '#121521',
          500: '#3A405A',
          600: '#2D3247',
          700: '#1F2334',
          800: '#121521',
          900: '#0A0C13',
          950: '#050609',
        },
        'secondary': {
          50: '#FAE5D4',
          100: '#F9DEC9',
          200: '#F7D7BE',
          300: '#F5D0B3',
          400: '#F3C9A8',
          500: '#F9DEC9',
          600: '#F7D7BE',
          700: '#F5D0B3',
          800: '#F3C9A8',
          900: '#F1C29D',
          950: '#EFBB92',
        }
      },
      fontFamily: {
        'sans': ['Inter', 'sans-serif'],
        'serif': ['Inter', 'sans-serif'],
      },
      fontSize: {
        'xs': ['0.75rem', { lineHeight: '1.5' }],
        'sm': ['0.875rem', { lineHeight: '1.5' }],
        'base': ['1rem', { lineHeight: '1.6' }],
        'lg': ['1.125rem', { lineHeight: '1.6' }],
        'xl': ['1.25rem', { lineHeight: '1.6' }],
        '2xl': ['1.5rem', { lineHeight: '1.5' }],
        '3xl': ['1.875rem', { lineHeight: '1.4' }],
        '4xl': ['2.25rem', { lineHeight: '1.3' }],
        '5xl': ['3rem', { lineHeight: '1.2' }],
        '6xl': ['3.75rem', { lineHeight: '1.1' }],
        '7xl': ['4.5rem', { lineHeight: '1' }],
        '8xl': ['6rem', { lineHeight: '1' }],
        '9xl': ['8rem', { lineHeight: '1' }],
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-out',
        'slide-up': 'slideUp 0.6s ease-out',
        'scale': 'scale 0.3s ease-in-out',
        'float': 'float 3s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        scale: {
          '0%': { transform: 'scale(1)' },
          '50%': { transform: 'scale(1.05)' },
          '100%': { transform: 'scale(1)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
      transitionTimingFunction: {
        'bounce-soft': 'cubic-bezier(0.34, 1.56, 0.64, 1)',
      },
      typography: {
        DEFAULT: {
          css: {
            '--tw-prose-body': '#F9DEC9',
            '--tw-prose-headings': '#F9DEC9',
            '--tw-prose-lead': '#F9DEC9',
            '--tw-prose-links': '#F5D0B3',
            '--tw-prose-bold': '#F9DEC9',
            '--tw-prose-counters': '#F9DEC9',
            '--tw-prose-bullets': '#F9DEC9',
            '--tw-prose-hr': '#F9DEC9',
            '--tw-prose-quotes': '#F9DEC9',
            '--tw-prose-quote-borders': '#F5D0B3',
            '--tw-prose-captions': '#F9DEC9',
            '--tw-prose-code': '#F9DEC9',
            '--tw-prose-pre-code': '#F9DEC9',
            '--tw-prose-pre-bg': '#3A405A',
            '--tw-prose-th-borders': '#F9DEC9',
            '--tw-prose-td-borders': '#F9DEC9',
          }
        }
      }
    },
  },
  plugins: [
    require('@tailwindcss/typography'),
  ],
}