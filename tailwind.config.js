/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          navy: '#1B365D',        // Primary brand color from doc
          navyDeep: '#0D1B2E',    // Darker tone for hero & footer
          navyLight: '#2A4B7C',   // Lighter accent navy
          orange: '#D9381E',      // Action/accent color from doc
          orangeHover: '#BF2E17', // Darker orange
          orangeLight: '#FFF1EE', // Subtle tint for badges
          amber: '#FF9F1C',       // Accent warning/gold
          slate: '#F4F7FB',       // Crisp background
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        heading: ['Montserrat', 'Inter', 'sans-serif'],
      },
      boxShadow: {
        'glow-orange': '0 0 25px -5px rgba(217, 56, 30, 0.4)',
        'glow-navy': '0 10px 30px -10px rgba(27, 54, 93, 0.3)',
      },
      animation: {
        'pulse-fast': 'pulse 1.5s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'bounce-gentle': 'bounce 2s infinite',
      }
    },
  },
  plugins: [],
}
