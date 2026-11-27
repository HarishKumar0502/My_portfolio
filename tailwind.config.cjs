/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          950: '#07060d',
          900: '#0e0c18',
          850: '#13111f',
          800: '#1a1728',
          700: '#2a2640',
        },
        volt: {
          DEFAULT: '#a78bfa',
          dim: '#8b5cf6',
        },
        iris: '#60a5fa',
      },
      fontFamily: {
        sans: ['Geist', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        serif: ['"Instrument Serif"', 'ui-serif', 'Georgia', 'serif'],
        mono: ['"Geist Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      keyframes: {
        marquee: {
          from: { transform: 'translateX(0)' },
          to: { transform: 'translateX(-50%)' },
        },
        aurora: {
          '0%, 100%': { transform: 'translate(0,0) scale(1)' },
          '33%': { transform: 'translate(6%,-4%) scale(1.08)' },
          '66%': { transform: 'translate(-5%,5%) scale(0.95)' },
        },
      },
      animation: {
        marquee: 'marquee 40s linear infinite',
        aurora: 'aurora 18s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
