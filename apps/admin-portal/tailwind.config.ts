import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  darkMode: ['class'],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: '#0f62fe',
          muted: '#a4b1ff'
        }
      }
    }
  },
  plugins: []
};

export default config;
