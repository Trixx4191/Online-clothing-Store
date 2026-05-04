/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Minimalist monochrome palette
        'min-black': '#111827',      // Primary dark text/bg
        'min-gray-100': '#f8f9fa',   // Off-white bg
        'min-gray-200': '#f1f3f4',   // Light surfaces
        'min-gray-400': '#a8b0b9',   // Borders, subtle elements
        'min-gray-600': '#6b7280',   // Accent (replaces gold), secondary text
        'min-gray-800': '#374151',   // Cards, dark surfaces
        'min-gray-900': '#1f2937',   // Darker elements
      },
      fontFamily: {
        'sans': ['Inter', 'system-ui', 'sans-serif'],
        'mono': ['JetBrains Mono', 'monospace'],
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'spin-slow': 'spin 20s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-20px)' },
        },
      },
    },
  },
  plugins: [],
}
