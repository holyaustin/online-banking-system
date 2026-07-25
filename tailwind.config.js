/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,jsx}',
    './components/**/*.{js,jsx}',
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          950: '#050914',
          900: '#0A1128',
          800: '#0F1B3D',
          700: '#152452',
        },
        brand: {
          50: '#EFF6FF',
          100: '#DBEAFE',
          200: '#BFDBFE',
          300: '#93C5FD',
          400: '#60A5FA',
          500: '#3B82F6',
          600: '#2563EB',
          700: '#1D4ED8',
          800: '#1E40AF',
          900: '#1E3A8A',
        },
        ink: {
          900: '#0B0D12',
          800: '#12151C',
          700: '#1C2029',
        },
      },
      fontFamily: {
        display: ['var(--font-display)', 'sans-serif'],
        sans: ['var(--font-body)', 'sans-serif'],
      },
      boxShadow: {
        card: '0 1px 2px rgba(10, 17, 40, 0.06), 0 8px 24px -12px rgba(10, 17, 40, 0.18)',
      },
      backgroundImage: {
        'grid-faint':
          'linear-gradient(rgba(30,58,138,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(30,58,138,0.06) 1px, transparent 1px)',
      },
    },
  },
  plugins: [],
};
