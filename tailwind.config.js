/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './app/components/**/*.{js,vue,ts}',
    './app/layouts/**/*.vue',
    './app/pages/**/*.vue',
    './app/plugins/**/*.{js,ts}',
    './app/app.vue',
    './app/error.vue',
  ],
  theme: {
    extend: {
      colors: {
        // Cores Semânticas Principais
        primary: {
          50: '#f3ecfd',
          100: '#e7d9fb',
          200: '#cfb3f7',
          300: '#b78df3',
          400: '#9f67ef',
          500: '#6531C7', // Cor principal
          600: '#5a2ab3',
          700: '#4d239f',
          800: '#401c8b',
          900: '#331577',
        },
        secondary: {
          50: '#f5f4f6',
          100: '#ebe9ed',
          200: '#d7d3db',
          300: '#c3bdc9',
          400: '#afa7b7',
          500: '#1E1B22', // Cor secundária
          600: '#1b181f',
          700: '#18151c',
          800: '#151219',
          900: '#120f16',
        },
        // Cores Neutras
        white: '#ffffff',
        black: '#000000',
        gray: {
          50: '#f9fafb',
          100: '#f3f4f6',
          200: '#e5e7eb',
          300: '#d1d5db',
          400: '#9ca3af',
          500: '#6b7280',
          600: '#4b5563',
          700: '#374151',
          800: '#1f2937',
          900: '#111827',
        },
        // Cores de Status
        success: {
          50: '#f0fdf4',
          100: '#dcfce7',
          500: '#22c55e',
          600: '#16a34a',
          700: '#15803d',
        },
        warning: {
          50: '#fffbeb',
          100: '#fef3c7',
          500: '#eab308',
          600: '#ca8a04',
          700: '#a16207',
        },
        error: {
          50: '#fef2f2',
          100: '#fee2e2',
          500: '#ef4444',
          600: '#dc2626',
          700: '#b91c1c',
        },
        info: {
          50: '#f0f9ff',
          100: '#e0f2fe',
          500: '#0ea5e9',
          600: '#0284c7',
          700: '#0369a1',
        },
      },
      backgroundImage: {
        'gradient-primary': 'linear-gradient(135deg, #6531C7 0%, #1E1B22 100%)',
        'gradient-primary-reverse': 'linear-gradient(135deg, #1E1B22 0%, #6531C7 100%)',
      },
    },
  },
  plugins: [
    function ({ addComponents }) {
      addComponents({
        '.glass-effect': {
          '@apply bg-white/7 backdrop-blur-sm px-8 py-6 rounded-lg': {},
        },
        '.hero-gradient': {
          '@apply bg-gradient-to-br from-secondary-500 via-secondary-600 to-primary-500': {},
        },
      })
    },
  ],
}
