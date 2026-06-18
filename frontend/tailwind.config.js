/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#121228',
        'ink-soft': '#4B4A63',
        paper: '#F6F7F2',
        volt: '#2FE6B8',
        'volt-dark': '#19B894',
        spark: '#FFC84B',
        coral: '#FF6B5E',
        line: '#E2E4DA',
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        body: ['"Inter"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      boxShadow: {
        chip: '0 1px 0 rgba(255,255,255,0.06) inset, 0 12px 30px -12px rgba(18,18,40,0.45)',
      },
    },
  },
  plugins: [],
};
