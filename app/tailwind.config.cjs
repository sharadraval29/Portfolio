/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html', './src/**/*.{ts,tsx,js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Sora', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
        mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'Monaco', 'Consolas', 'monospace'],
      },
      colors: {
        surface: {
          0: '#05080f',
          1: '#080e1a',
          2: '#0c1424',
          3: '#111c32',
        },
        accent: {
          blue: '#60a5fa',
          sky: '#38bdf8',
          mint: '#34d399',
          teal: '#65daca',
        },
      },
      boxShadow: {
        soft: '0 20px 60px -30px rgba(0, 0, 0, 0.8)',
        glow: '0 14px 40px -20px rgba(59, 130, 246, 0.55)',
      },
    },
  },
  plugins: [],
};
