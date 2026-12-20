/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: '#000000',
        signal: {
          red: '#ff3b1d',
          hover: '#ff5238',
        },
        navy: {
          950: '#070709',
          900: '#0e0e12',
          850: '#141419',
          800: '#1c1c22',
        },
      },
      fontFamily: {
        display: ['"Hanken Grotesk"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        sans: ['"Hanken Grotesk"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      maxWidth: {
        content: '1320px',
      },
    },
  },
  plugins: [],
}
