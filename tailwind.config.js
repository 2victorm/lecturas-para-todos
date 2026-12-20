/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#eaf1fb',
          100: '#d3e2f6',
          500: '#2f6bbf',
          600: '#1f4e9c',
          700: '#173f7d',
        },
        ink: {
          800: '#18263a',
          900: '#0f1b2d',
        },
      },
      fontFamily: {
        sans: ['"Noto Sans"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
