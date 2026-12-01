/** @type {import('tailwindcss').Config} */
module.exports = {
  future: {
    hoverOnlyWhenSupported: true,
  },
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './content/**/*.ts',
  ],
  theme: {
    extend: {
      colors: {
        primary: { DEFAULT: '#006AFF', deep: '#0047B3', night: '#00245C' },
        secondary: '#127bcb',
        accent: '#F4F2E7',
        background: '#FFFFFF',
        ink: { DEFAULT: '#0A0A0A', soft: '#3D3D3D', muted: '#6B6B6B' },
        cream: '#F4F2E7',
        sky: { 50: '#F2F7FF', 100: '#DBEBFF', 200: '#CCE2FF', 300: '#B0D1FF' },
        concrete: { DEFAULT: '#ECEFF2', line: '#D9DEE4' },
      },
      fontFamily: {
        cheddar: ['var(--font-display)', 'Big Shoulders Stencil Display', 'sans-serif'],
        montserrat: ['var(--font-body)', 'Montserrat', 'sans-serif'],
        display: ['var(--font-display)', 'Big Shoulders Stencil Display', 'sans-serif'],
        sans: ['var(--font-body)', 'Montserrat', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        card: '1.5rem',
        panel: '2rem',
      },
      boxShadow: {
        card: '0 1px 2px rgba(10, 36, 92, 0.06), 0 12px 32px -12px rgba(10, 36, 92, 0.18)',
        lift: '0 2px 4px rgba(10, 36, 92, 0.08), 0 24px 48px -16px rgba(10, 36, 92, 0.28)',
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.5s ease-out',
        'bounce-slow': 'bounce 2s infinite',
        marquee: 'marquee var(--marquee-duration, 40s) linear infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        marquee: {
          from: { transform: 'translateX(0)' },
          to: { transform: 'translateX(-50%)' },
        },
      },
    },
  },
  plugins: [],
}
