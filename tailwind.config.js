/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        medianoche: '#090d16',
        vino: '#260711',
        champan: '#e6c27a',
        champanClaro: '#f7df9c',
        marfil: '#fdf6ec',
      },
      fontFamily: {
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        script: ['"Great Vibes"', 'cursive'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        cristal: '0 0 30px rgba(230, 194, 122, 0.08)',
        oroSuave: '0 0 24px rgba(230, 194, 122, 0.25)',
      },
    },
  },
  plugins: [],
}
