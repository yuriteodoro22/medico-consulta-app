import type { Config } from 'tailwindcss'

const config: Config = {
  content: ["./pages/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}", "./app/**/*.{js,ts,jsx,tsx,mdx}", "./contexts/**/*.{js,ts,jsx,tsx,mdx}", "*.{js,ts,jsx,tsx,mdx}"],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Light Mode Colors
        light: {
          primary: '#FFFFFF',
          secondary: '#F8FAFC',
          text: '#1E293B',
          'text-secondary': '#64748B',
          accent: '#3B82F6',
          success: '#10B981',
          purple: '#8B5CF6',
          border: '#E2E8F0',
        },
        // Dark Mode Colors
        dark: {
          primary: '#0F172A',
          secondary: '#1E293B',
          text: '#F8FAFC',
          'text-secondary': '#CBD5E1',
          accent: '#60A5FA',
          success: '#34D399',
          purple: '#A78BFA',
          border: '#334155',
        }
      },
      fontFamily: {
        inter: ['Inter', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.3s ease-in-out',
        'slide-in': 'slideIn 0.3s ease-in-out',
        'pulse-soft': 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideIn: {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(0)' },
        },
      },
    },
  },
  plugins: [],
}
export default config
