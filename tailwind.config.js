/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        // Playful rounded display font for headings
        sora: ['"Baloo 2"', 'sans-serif'],
        // Friendly rounded body font
        dm: ['Quicksand', 'sans-serif'],
        // Distinct mono for tags/labels
        mono: ['"Space Mono"', 'monospace'],
      },
      colors: {
        bg: {
          primary: '#fdf6ec',
          secondary: '#fbeed9',
          card: '#fffdf8',
        },
        cream: {
          50: '#fffdf8',
          100: '#fdf6ec',
          200: '#fbeed9',
          300: '#f6e2c4',
          400: '#eccc94',
        },
        ink: {
          800: '#3b2c1a',
          700: '#4a3820',
          600: '#6b5636',
          500: '#8a7350',
          400: '#a9926c',
        },
        sunset: {
          coral: '#ff7d5c',
          gold: '#f5a623',
          teal: '#1fa393',
          pink: '#f4679c',
          plum: '#8c5cf5',
        },
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'float-slow': 'float 9s ease-in-out infinite',
        'float-fast': 'float 4s ease-in-out infinite',
        'pulse-glow': 'pulseGlow 3s ease-in-out infinite',
        'border-rotate': 'borderRotate 4s linear infinite',
        'shimmer': 'shimmer 2.5s infinite',
        'text-shimmer': 'textShimmer 4s ease-in-out infinite',
        'aurora': 'aurora 15s ease infinite',
        'orbit': 'orbit 20s linear infinite',
        'orbit-reverse': 'orbit 25s linear infinite reverse',
        'scan': 'scan 3s ease-in-out infinite',
        'blink': 'blink 1.2s step-end infinite',
        'wave': 'wave 2.2s ease-in-out infinite',
        'scratch': 'scratch 1.4s ease-in-out infinite',
        'bounce-trophy': 'bounceTrophy 1.8s ease-in-out infinite',
        'wiggle': 'wiggle 3s ease-in-out infinite',
        'sparkle': 'sparkle 2s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: '0.4', transform: 'scale(1)' },
          '50%': { opacity: '0.8', transform: 'scale(1.08)' },
        },
        borderRotate: {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% center' },
          '100%': { backgroundPosition: '200% center' },
        },
        textShimmer: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        aurora: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '25%': { backgroundPosition: '100% 50%' },
          '50%': { backgroundPosition: '100% 0%' },
          '75%': { backgroundPosition: '0% 100%' },
        },
        orbit: {
          '0%': { transform: 'rotate(0deg) translateX(120px) rotate(0deg)' },
          '100%': { transform: 'rotate(360deg) translateX(120px) rotate(-360deg)' },
        },
        scan: {
          '0%, 100%': { opacity: '0', transform: 'translateY(-100%)' },
          '50%': { opacity: '1', transform: 'translateY(100%)' },
        },
        blink: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0' },
        },
        wave: {
          '0%, 100%': { transform: 'rotate(0deg)' },
          '20%': { transform: 'rotate(14deg)' },
          '40%': { transform: 'rotate(-8deg)' },
          '60%': { transform: 'rotate(14deg)' },
          '80%': { transform: 'rotate(-4deg)' },
        },
        scratch: {
          '0%, 100%': { transform: 'translateY(0) rotate(0deg)' },
          '25%': { transform: 'translateY(-2px) rotate(-6deg)' },
          '50%': { transform: 'translateY(1px) rotate(4deg)' },
          '75%': { transform: 'translateY(-1px) rotate(-3deg)' },
        },
        bounceTrophy: {
          '0%, 100%': { transform: 'translateY(0) scale(1)' },
          '50%': { transform: 'translateY(-10px) scale(1.05)' },
        },
        wiggle: {
          '0%, 100%': { transform: 'rotate(-2deg)' },
          '50%': { transform: 'rotate(2deg)' },
        },
        sparkle: {
          '0%, 100%': { opacity: '0.3', transform: 'scale(0.8) rotate(0deg)' },
          '50%': { opacity: '1', transform: 'scale(1.2) rotate(25deg)' },
        },
      },
      backgroundSize: {
        '300%': '300%',
      },
    },
  },
  plugins: [],
}
