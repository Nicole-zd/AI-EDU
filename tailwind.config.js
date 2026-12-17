/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{vue,js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#3479E8',
        secondary: '#27B99A',
        accent: '#FF9D42',
        canvas: '#F5F7FB',
      },
      fontFamily: {
        sans: [
          'PingFang SC',
          'Microsoft YaHei',
          'HarmonyOS Sans SC',
          'system-ui',
          'sans-serif',
        ],
      },
      boxShadow: {
        card: '0 8px 30px rgba(52, 121, 232, 0.08)',
      },
      borderRadius: {
        xl: '16px',
        '2xl': '24px',
      },
    },
  },
  plugins: [],
}
