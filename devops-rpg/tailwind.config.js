/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'rpg-dark': '#1a1a2e',
        'rpg-panel': '#16213e',
        'rpg-accent': '#e94560',
        'rpg-text': '#e0e0e0',
        'rpg-locked': '#533483',
        'rpg-unlocked': '#0f3460',
        'rpg-completed': '#e94560',
      },
    },
  },
  plugins: [],
}
