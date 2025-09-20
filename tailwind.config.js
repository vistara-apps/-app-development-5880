/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: 'hsl(210, 36%, 96%)',
        accent: 'hsl(30, 95%, 55%)',
        border: 'hsl(210, 25%, 87%)',
        primary: 'hsl(210, 98%, 50%)',
        surface: 'hsl(0, 0%, 100%)',
        textPrimary: 'hsl(210, 29%, 23%)',
        textSecondary: 'hsl(210, 22%, 49%)',
        dark: {
          bg: 'hsl(210, 40%, 8%)',
          surface: 'hsl(210, 40%, 12%)',
          border: 'hsl(210, 30%, 20%)',
          textPrimary: 'hsl(210, 40%, 95%)',
          textSecondary: 'hsl(210, 30%, 70%)',
        }
      },
      borderRadius: {
        'sm': '6px',
        'md': '10px',
        'lg': '16px',
        'xl': '24px',
      },
      spacing: {
        'sm': '8px',
        'md': '12px',
        'lg': '20px',
        'xl': '32px',
      },
      boxShadow: {
        'card': '0 4px 12px hsla(210, 29%, 23%, 0.1)',
        'modal': '0 10px 30px hsla(210, 29%, 23%, 0.15)',
        'dark-card': '0 4px 12px hsla(0, 0%, 0%, 0.3)',
      },
      animation: {
        'fade-in': 'fadeIn 250ms cubic-bezier(0.22,1,0.36,1)',
        'slide-up': 'slideUp 250ms cubic-bezier(0.22,1,0.36,1)',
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
      }
    },
  },
  plugins: [],
}