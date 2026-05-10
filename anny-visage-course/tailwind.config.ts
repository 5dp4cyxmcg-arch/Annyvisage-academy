import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        nude: '#EAD5C9',
        champagne: '#F4E7D3',
        softPink: '#F1DDE1',
        milkBeige: '#F7F1E8',
        warmIvory: '#FFF9F2',
        deepBrown: '#3A2A22',
        mutedGold: '#B18A5A'
      },
      boxShadow: {
        glow: '0 10px 40px rgba(177, 138, 90, 0.25)'
      }
    }
  },
  plugins: []
};

export default config;
