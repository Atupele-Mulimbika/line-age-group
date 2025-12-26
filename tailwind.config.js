/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Corporate colors
        'corporate-navy': '#0f172a',
        'corporate-blue': '#1e40af',
        'corporate-sky': '#0ea5e9',
        'corporate-teal': '#0d9488',
        
        // Neutral colors
        'charcoal': '#1e293b',
        'midnight': '#0f172a',
        'slate-gray': '#64748b',
        'pearl-gray': '#cbd5e1',
        
        // Accent colors
        'accent-gold': '#f59e0b',
        'success-emerald': '#10b981',
        
        // Paper/text colors
        'paper-white': '#f8fafc',
        
        // Line-Age specific
        'lineage-gold': '#f59e0b',
        'lineage-blue': '#3b82f6',
        'lineage-cyan': '#06b6d4',
      },
      fontFamily: {
        'serif': ['Cormorant Garamond', 'serif'],
        'display': ['Inter', 'sans-serif'],
        'mono': ['JetBrains Mono', 'monospace'],
      },
      animation: {
        'pulse-soft': 'pulse 3s ease-in-out infinite',
        'float': 'float 3s ease-in-out infinite',
        'gradient-flow': 'gradient 3s ease infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        gradient: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        }
      },
      boxShadow: {
        'subtle': '0 4px 20px rgba(0, 0, 0, 0.1)',
        'elevated': '0 10px 40px rgba(0, 0, 0, 0.2)',
        'floating': '0 20px 60px rgba(0, 0, 0, 0.3)',
        'glow-blue': '0 0 40px rgba(56, 189, 248, 0.4)',
      },
      backgroundImage: {
        'grid-pattern': "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%239C92AC' fill-opacity='0.05'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")",
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
      },
    },
  },
  plugins: [],
}