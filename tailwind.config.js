/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        darkBg: '#07070d',
        darkCard: '#101018',
        accentOrange: '#ff8c00',
        accentPurple: '#8b5cf6',
      },
      boxShadow: {
        'neon-orange': '0 0 20px rgba(255, 140, 0, 0.15), 0 0 40px rgba(255, 140, 0, 0.05)',
        'neon-purple': '0 0 20px rgba(139, 92, 246, 0.15), 0 0 40px rgba(139, 92, 246, 0.05)',
        'glass': 'inset 0 1px 1px rgba(255, 255, 255, 0.05)',
      },
    },
  },
  plugins: [],
}