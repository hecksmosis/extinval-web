import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './sanity/**/*.{js,ts,jsx,tsx,mdx}'
  ],
  theme: {
    extend: {
      colors: {
        navy: '#0B1E3D',
        industrial: '#5B6675',
        safety: '#C8102E'
      },
      boxShadow: {
        card: '0 12px 30px rgba(11, 30, 61, 0.12)'
      }
    }
  },
  plugins: []
};

export default config;
