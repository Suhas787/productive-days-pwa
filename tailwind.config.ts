import type { Config } from 'tailwindcss'

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      transitionDuration: {
        300: '300ms',
      },
      boxShadow: {
        glass: '0 10px 30px rgba(0,0,0,0.25)',
      },
    },
  },
  plugins: [],
} satisfies Config

