import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}', './lib/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        'cafe-bg': '#f6f1e8',
        'cafe-bg2': '#eee6d9',
        'cafe-card': '#fffdf9',
        'cafe-photo': '#e8ded0',
        'cafe-espresso': '#34231d',
        'cafe-espresso2': '#56392d',
        'cafe-rose': '#8c3f45',
        'cafe-rose-dark': '#6e2e33',
        'cafe-rose-soft': '#f4e7e8',
        'cafe-rose-border': '#d9b4b7',
        'cafe-ink': '#2d211c',
        'cafe-muted': '#63544c',
        'cafe-line': '#e3d9cb',
        'cafe-line-strong': '#c9b9a6',
        'cafe-line-soft': '#d6c8b6',
        'cafe-sage': '#4e6b48',
      },
      fontFamily: { sans: ['Vazirmatn', 'sans-serif'] },
      keyframes: {
        heroRise: {
          from: { opacity: '0', transform: 'translateY(34px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        'hero-rise': 'heroRise 1.2s cubic-bezier(0.16,1,0.3,1) both',
        'hero-rise-2': 'heroRise 1.4s cubic-bezier(0.16,1,0.3,1) 0.18s both',
      },
    },
  },
  plugins: [],
}
export default config