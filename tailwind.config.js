/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        ipso: {
          orange: '#F26522',
          'orange-supporting': '#F58357',
          peach: '#FBC8B4',
          green: '#1E5F2F',
          'green-supporting': '#72B164',
          surface: '#FBFBFB',
          'surface-card': '#FFFFFF',
          'surface-subtle': '#F4F5F6',
          border: '#E5E7EB',
          'border-strong': '#D1D5DB',
          dark: '#0D1117',
          'dark-card': '#161B22',
          'dark-border': 'rgba(255, 255, 255, 0.08)',
          'dark-subtle': 'rgba(255, 255, 255, 0.04)',
        }
      },
      fontFamily: {
        heading: ['"Helvetica Neue"', 'Helvetica', 'Arial', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        sans: ['"Helvetica Neue"', 'Helvetica', 'Arial', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        body: ['Inter', '-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'Roboto', 'sans-serif'],
        technical: ['Inter', '-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'Roboto', 'sans-serif'],
      },
      spacing: {
        '18': '4.5rem',
        '22': '5.5rem',
        '30': '7.5rem',
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
        '4xl': '2rem',
      },
      boxShadow: {
        'subtle': '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
        'card': '0 4px 20px -2px rgba(0, 0, 0, 0.05), 0 2px 6px -1px rgba(0, 0, 0, 0.02)',
        'card-hover': '0 12px 32px -4px rgba(0, 0, 0, 0.08), 0 4px 12px -2px rgba(0, 0, 0, 0.03)',
        'elevated': '0 20px 40px -8px rgba(0, 0, 0, 0.12)',
        'glow-orange': '0 0 30px -5px rgba(242, 101, 34, 0.25)',
        'glow-green': '0 0 30px -5px rgba(30, 95, 47, 0.25)',
      },
      transitionTimingFunction: {
        'amicro': 'cubic-bezier(0.16, 1, 0.3, 1)',
      }
    },
  },
  plugins: [],
}
