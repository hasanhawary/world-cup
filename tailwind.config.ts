export default {
  content: [
    "./components/**/*.{js,ts,vue}",
    "./layouts/**/*.vue",
    "./pages/**/*.vue",
    "./app.vue",
    "./plugins/**/*.{js,ts}",
    "./composables/**/*.{ts,js}",
    "./stores/**/*.{ts,js}",
    "./services/**/*.{ts,js}"
  ],
  theme: {
    extend: {
      colors: {
        worldcup: {
          50: '#f0f7ff',
          100: '#e0efff',
          200: '#baddff',
          300: '#7cc4ff',
          400: '#36a6ff',
          500: '#0c8aff',
          600: '#006bdf',
          700: '#0054b4',
          800: '#004694',
          900: '#003c7a',
          950: '#002754',
        },
        midnight: {
          50: '#f0f1fa',
          100: '#e0e2f5',
          200: '#c1c4eb',
          300: '#a2a1e0',
          400: '#837dd4',
          500: '#6b5dc6',
          600: '#5a46b2',
          700: '#4b3899',
          800: '#3e307d',
          900: '#352b65',
          950: '#0f0b1a',
        },
        gold: {
          50: '#fffbea',
          100: '#fff6c5',
          200: '#ffed85',
          300: '#ffdd46',
          400: '#ffcb1b',
          500: '#f5ad04',
          600: '#d98400',
          700: '#b45d03',
          800: '#92480a',
          900: '#773c0c',
          950: '#451e02',
        }
      },
      fontFamily: {
        display: ['Inter', 'system-ui', 'sans-serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
      },
      backdropBlur: {
        xs: '2px',
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 6s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        glow: {
          '0%': { boxShadow: '0 0 20px rgba(12, 138, 255, 0.3)' },
          '100%': { boxShadow: '0 0 40px rgba(12, 138, 255, 0.6)' },
        }
      }
    }
  },
  plugins: [],
}
