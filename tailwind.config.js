/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#00D4FF',
        secondary: '#7C3AED',
        accent: '#10B981',
        danger: '#EF4444',
        'bg-dark': '#0A0E1A',
        'bg-card': '#111827',
        'bg-surface': '#1F2937',
        'text-primary': '#F9FAFB',
        'text-muted': '#6B7280',
        'border-glow': 'rgba(0,212,255,0.3)',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Space Grotesk', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
    },
  },
  plugins: [],
}