/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    screens: {
      sm: '640px',
      promomd: '735px',
      navmd: '834px',
      herolarge: '1069px',
      xl: '1280px',
    },
    extend: {
      colors: {
        apple: {
          text: '#1d1d1f',
          secondary: '#6e6e73',
          tertiary: '#86868b',
          bg: '#ffffff',
          surface: '#f5f5f7',
          nav: '#fafafc',
          border: '#d2d2d7',
          blue: '#0071e3',
          blueHover: '#0077ed',
          link: '#0066cc',
          linkDark: '#2997ff',
          holiday: '#8c0d3c',
        },
      },
      fontFamily: {
        sans: [
          '-apple-system',
          'BlinkMacSystemFont',
          '"SF Pro Text"',
          '"SF Pro Display"',
          '"Inter"',
          '"Segoe UI"',
          'Roboto',
          'Helvetica',
          'Arial',
          'sans-serif',
        ],
        display: [
          '-apple-system',
          'BlinkMacSystemFont',
          '"SF Pro Display"',
          '"Inter"',
          '"Segoe UI"',
          'sans-serif',
        ],
      },
    },
  },
  plugins: [],
};
