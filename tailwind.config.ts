import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}'
  ],
  theme: {
    extend: {
      colors: {
        dusk: {
          500: '#37475C',
          600: '#2E3948'
        },
        blush: '#F7B3B9',
        moss: '#6F8A63'
      }
    }
  },
  plugins: []
};

export default config;
