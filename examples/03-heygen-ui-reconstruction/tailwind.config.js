/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: '#00c4ff',
          accessible: '#00a7d9',
          text: '#007091',
          select: '#e3f4fa',
          hover: '#cff0fb',
          50: '#e6f9ff',
          100: '#c2f1ff',
          500: '#00c4ff',
          600: '#00a7d9',
          800: '#007091',
        },
        ink: {
          title: '#232833',
          body: '#4e5666',
          support: '#687080',
          disable: '#bcc1cc',
        },
        surface: {
          canvas: '#f7f8fa',
          card: '#ffffff',
          hover: '#eaecee',
          shimmer: '#f3f3f5',
        },
        line: {
          DEFAULT: '#e2e3e6',
          solid: '#eaecee',
          darker: '#cdced2',
        },
      },
      fontFamily: {
        display: ['"Plus Jakarta Sans"', '"Inter"', 'system-ui', '-apple-system', 'sans-serif'],
        sans: ['"Inter"', '-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'Roboto', 'sans-serif'],
      },
      boxShadow: {
        elevated: '0px 2px 4px -2px rgba(0, 0, 0, 0.06), 0px 4px 8px -2px rgba(0, 0, 0, 0.10)',
        subtle: '0px 1px 3px rgba(15, 23, 42, 0.04), 0px 1px 2px rgba(15, 23, 42, 0.03)',
        modal: '0px 24px 56px -12px rgba(15, 23, 42, 0.24)',
      },
    },
  },
  plugins: [],
};
