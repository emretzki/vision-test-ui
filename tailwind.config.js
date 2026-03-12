/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Microsoft Fluent / Azure Portal inspired palette
        azure: {
          50: '#f0f6ff',
          100: '#dbeafe',
          200: '#bfdbfe',
          300: '#93c5fd',
          400: '#60a5fa',
          500: '#0078D4',  // Primary Azure Blue
          600: '#0065b5',
          700: '#00509a',
          800: '#003c7a',
          900: '#002960',
        },
        fluent: {
          // Neutrals
          'gray-10': '#faf9f8',
          'gray-20': '#f3f2f1',
          'gray-30': '#edebe9',
          'gray-40': '#e1dfdd',
          'gray-50': '#d2d0ce',
          'gray-60': '#c8c6c4',
          'gray-70': '#bebbb8',
          'gray-80': '#b3b0ad',
          'gray-90': '#a19f9d',
          'gray-100': '#979593',
          'gray-110': '#8a8886',
          'gray-120': '#797775',
          'gray-130': '#717070',
          'gray-140': '#605e5c',
          'gray-150': '#484644',
          'gray-160': '#3b3a39',
          'gray-170': '#323130',
          'gray-180': '#292827',
          'gray-190': '#201f1e',
          'gray-200': '#161514',
          // Status colors
          'success': '#107C10',
          'warning': '#D83B01',
          'error': '#A4262C',
          'info': '#0078D4',
          // Semantic
          'accent': '#0078D4',
          'accent-hover': '#106ebe',
          'accent-pressed': '#005a9e',
        }
      },
      fontFamily: {
        'segoe': ['"Segoe UI"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      fontSize: {
        'xxs': '0.65rem',
      },
      boxShadow: {
        'fluent': '0 1.6px 3.6px rgba(0,0,0,0.132), 0 0.3px 0.9px rgba(0,0,0,0.108)',
        'fluent-md': '0 3.2px 7.2px rgba(0,0,0,0.132), 0 0.6px 1.8px rgba(0,0,0,0.108)',
        'fluent-lg': '0 6.4px 14.4px rgba(0,0,0,0.132), 0 1.2px 3.6px rgba(0,0,0,0.108)',
      },
      screens: {
        'xl': '1280px',
        '2xl': '1536px',
        '3xl': '1920px',
      },
    },
  },
  plugins: [],
}
