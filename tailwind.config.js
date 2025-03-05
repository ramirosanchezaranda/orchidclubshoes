/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        'neutral-bg': '#121212',
        'neutral-bg-secondary': '#1E1E1E',
        'neutral-bg-tertiary': '#252525',
        'neutral-text': '#F0F0F0',
        'neutral-text-secondary': '#BDBDBD',
        'accent-orange': '#FF6B35',
        'accent-blue': '#4ECDC4',
      },
      fontFamily: {
        'sans-primary': ['Albert Sans', 'sans-serif'],
        'sans-secondary': ['Albert Sans', 'sans-serif'],
      },
      animation: {
        'subtle-fade': 'subtleFade 0.5s ease-in-out',
        'scale-hover': 'scaleHover 0.3s ease-in-out',
      },
      keyframes: {
        subtleFade: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        scaleHover: {
          '0%': { transform: 'scale(1)' },
          '100%': { transform: 'scale(1.05)' },
        }
      },
      borderRadius: {
        'xl': '12px',
        '2xl': '16px',
        '3xl': '24px',
        'inv': '-12px', // Inverted border radius
      }
    },
  },
  plugins: [],
}
