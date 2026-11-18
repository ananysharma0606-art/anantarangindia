/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#F7F3EA',
        surface: '#FFFFFF',
        ink: '#1C1B19',
        muted: '#6B665C',
        hairline: '#E3DCCD',
        accent: {
          DEFAULT: '#26358F',
          hover: '#1E2B77',
          subtle: '#EEF0FA',
        },
        highlight: {
          DEFAULT: '#D99A1E',
          subtle: '#FBF5E8',
        },
        dark: {
          DEFAULT: '#14130F',
          surface: '#1E1D19',
        },
        city: {
          panipat: '#8C4E28',
          jaipur: '#8F263E',
          moradabad: '#8A6820',
          firozabad: '#1E6863',
          varanasi: '#5A2268',
          ludhiana: '#2A4A6E',
          kanpur: '#6D4C3D',
          saharanpur: '#5F5036',
        }
      },
      fontFamily: {
        serif: ['Newsreader', 'Fraunces', 'Georgia', 'serif'],
        sans: ['"Instrument Sans"', 'Geist', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
      },
      letterSpacing: {
        tighter: '-0.04em',
        tight: '-0.025em',
        normal: '0',
        wide: '0.04em',
        widest: '0.08em',
      },
      borderRadius: {
        DEFAULT: '4px',
        md: '6px',
        lg: '8px',
      },
      boxShadow: {
        subtle: '0 2px 8px -2px rgba(28, 27, 25, 0.04), 0 1px 3px -1px rgba(28, 27, 25, 0.02)',
        float: '0 8px 24px -4px rgba(28, 27, 25, 0.06), 0 2px 6px -1px rgba(28, 27, 25, 0.04)',
      },
      maxWidth: {
        reading: '65ch',
      }
    },
  },
  plugins: [],
}
