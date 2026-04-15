/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#2D6A4F',
        secondary: '#40916C',
        accent: '#E07A5F',
        darkText: '#1B1B2F',
        normalText: '#333333',
        lightText: '#666666',
        bg: '#F8F9FA',
        successBg: '#D8F3DC',
        warningBg: '#FFF3CD',
        infoBg: '#D6EAF8',
        errorBg: '#FADBD8',
        specialBg: '#E8DAEF',
      },
      fontFamily: {
        sans: ['PingFang SC', 'Microsoft YaHei', 'Arial', 'sans-serif'],
        din: ['DIN Alternate', 'Arial', 'sans-serif'],
      },
      spacing: {
        '4': '4px',
        '8': '8px',
        '12': '12px',
        '16': '16px',
        '20': '20px',
        '24': '24px',
        '32': '32px',
        '48': '48px',
      },
      borderRadius: {
        '4': '4px',
        '8': '8px',
        '12': '12px',
        '16': '16px',
        '24': '24px',
        'full': '50%',
      },
      animation: {
        'breathing': 'breathing 4s ease-in-out infinite',
        'shimmer': 'shimmer 1.5s linear infinite',
      },
      keyframes: {
        breathing: {
          '0%, 100%': { transform: 'scale(1)' },
          '50%': { transform: 'scale(1.1)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-1000px 0' },
          '100%': { backgroundPosition: '1000px 0' },
        },
      },
    },
  },
  plugins: [],
}