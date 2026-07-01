/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        // Body / UI copy.
        sans: [
          'Inter',
          'ui-sans-serif',
          'system-ui',
          '-apple-system',
          'Segoe UI',
          'Roboto',
          'Helvetica Neue',
          'Arial',
          'sans-serif',
        ],
        // Display / headlines / brand — gives the cockpit a distinct voice.
        display: ['Sora', 'Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        // Tabular data readouts (scores, metrics, timestamps).
        mono: ['"Space Grotesk"', 'Inter', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      colors: {
        /* ── Existing tokens (kept for backward-compat across the app) ── */
        ink: {
          950: '#04060e',
          900: '#060a16',
          800: '#0b1120',
          700: '#111a30',
        },
        brand: {
          50: '#eef6ff',
          100: '#d9ecff',
          200: '#bcdcff',
          300: '#8ec4ff',
          400: '#59a2ff',
          500: '#327dff',
          600: '#1b5cf5',
          700: '#1747e1',
          800: '#193bb6',
          900: '#1a378f',
        },
        sky2: {
          400: '#38d6ff',
          500: '#0bbef0',
        },

        /* ── AnytimeWeather brand system ── */
        // Deep midnight / navy base
        midnight: {
          950: '#03050d',
          900: '#060a16',
          850: '#080e1e',
          800: '#0b1224',
          700: '#101a33',
          600: '#172444',
          500: '#20325c',
        },
        // Electric sky blue — the primary brand accent
        sky: {
          200: '#b6e2ff',
          300: '#7cc6ff',
          400: '#3aa6ff',
          500: '#0a84ff',
          600: '#0066e0',
        },
        // Storm purple — secondary accent, "intelligence"
        storm: {
          300: '#c0a8ff',
          400: '#9c7bff',
          500: '#7a4dff',
          600: '#5f2fe0',
        },
        // Sunrise amber — warmth / horizon
        sunrise: {
          300: '#ffd79a',
          400: '#ffb35c',
          500: '#ff923d',
        },
        // Signal green — good windows / go
        signal: {
          300: '#7bedb0',
          400: '#34d98a',
          500: '#12b76a',
        },
        // Warning amber — caution
        caution: {
          300: '#ffdd7a',
          400: '#f5be3d',
          500: '#e69913',
        },
        // Alert red — not recommended / don't go
        alert: {
          300: '#ffa1a1',
          400: '#ff5c5c',
          500: '#ef3838',
        },
        // Soft cloud whites & mist grays
        cloud: '#f3f8ff',
        mist: {
          100: '#e2e9f7',
          200: '#b9c5e0',
          300: '#8593b6',
          400: '#5a668a',
          500: '#3b466a',
        },
      },
      boxShadow: {
        glow: '0 0 0 1px rgba(120,170,255,0.12), 0 20px 60px -20px rgba(36,98,255,0.45)',
        'glow-sm': '0 0 0 1px rgba(120,170,255,0.10), 0 10px 30px -12px rgba(36,98,255,0.35)',
        'glow-signal': '0 0 0 1px rgba(52,217,138,0.18), 0 16px 50px -18px rgba(18,183,106,0.5)',
        'glow-storm': '0 0 0 1px rgba(156,123,255,0.18), 0 20px 60px -20px rgba(122,77,255,0.45)',
        cockpit: '0 40px 120px -40px rgba(6,12,30,0.95), inset 0 1px 0 0 rgba(255,255,255,0.06)',
      },
      backgroundImage: {
        'radial-fade':
          'radial-gradient(60% 60% at 50% 0%, rgba(40,110,255,0.25) 0%, rgba(7,11,24,0) 70%)',
        'grid-fade':
          'linear-gradient(to right, rgba(255,255,255,0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.045) 1px, transparent 1px)',
        // Weather-map contour shapes for section backgrounds.
        'horizon-glow':
          'radial-gradient(120% 90% at 50% 120%, rgba(255,146,61,0.10) 0%, rgba(122,77,255,0.10) 30%, rgba(4,6,14,0) 62%)',
        'aurora':
          'conic-gradient(from 200deg at 70% 30%, rgba(10,132,255,0.14), rgba(122,77,255,0.12), rgba(52,217,138,0.08), rgba(10,132,255,0.14))',
        'noise':
          "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='140' height='140'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.5'/%3E%3C/svg%3E\")",
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(14px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        'pulse-glow': {
          '0%, 100%': { opacity: '0.5' },
          '50%': { opacity: '1' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        'float-slow': {
          '0%, 100%': { transform: 'translateY(0px) translateX(0px)' },
          '50%': { transform: 'translateY(-16px) translateX(6px)' },
        },
        // Expanding radar ping ring.
        radar: {
          '0%': { transform: 'scale(0.35)', opacity: '0.7' },
          '80%': { opacity: '0' },
          '100%': { transform: 'scale(1.4)', opacity: '0' },
        },
        // Rotating radar sweep line.
        sweep: {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
        shimmer: {
          '0%': { transform: 'translateX(-120%)' },
          '100%': { transform: 'translateX(120%)' },
        },
        // Slow aurora drift for hero backdrop.
        aurora: {
          '0%, 100%': { transform: 'translate3d(0,0,0) rotate(0deg)' },
          '50%': { transform: 'translate3d(-4%,2%,0) rotate(8deg)' },
        },
        // Timeline bars growing on reveal.
        'grow-bar': {
          '0%': { transform: 'scaleY(0.15)', opacity: '0' },
          '100%': { transform: 'scaleY(1)', opacity: '1' },
        },
        // Scanning location line.
        scanline: {
          '0%': { transform: 'translateY(-100%)', opacity: '0' },
          '10%, 90%': { opacity: '1' },
          '100%': { transform: 'translateY(300%)', opacity: '0' },
        },
        'signal-blip': {
          '0%, 100%': { opacity: '1', transform: 'scale(1)' },
          '50%': { opacity: '0.35', transform: 'scale(0.7)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.7s cubic-bezier(0.22,1,0.36,1) both',
        'fade-in': 'fade-in 0.8s ease-out both',
        'pulse-glow': 'pulse-glow 3.4s ease-in-out infinite',
        float: 'float 6s ease-in-out infinite',
        'float-slow': 'float-slow 9s ease-in-out infinite',
        radar: 'radar 3.4s ease-out infinite',
        sweep: 'sweep 5s linear infinite',
        shimmer: 'shimmer 2.6s ease-in-out infinite',
        aurora: 'aurora 18s ease-in-out infinite',
        'grow-bar': 'grow-bar 0.6s cubic-bezier(0.22,1,0.36,1) both',
        scanline: 'scanline 3.2s ease-in-out infinite',
        'signal-blip': 'signal-blip 1.8s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
