/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        paper: '#FAFAF8',
        ink: '#16160F',
        line: '#DEDDD3',
        muted: '#78776C',
        accent: '#2E4034',
        accentSoft: '#EDEFE9',
        clay: '#B5654A',
      },
      fontFamily: {
        display: ['"Instrument Serif"', 'serif'],
        body: ['"Inter"', 'sans-serif'],
      },
      letterSpacing: {
        widest2: '.22em',
      },
    },
  },
  plugins: [],
}
