/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: 'hsl(240 80% 50%)',
        accent: 'hsl(170 60% 45%)',
        bg: 'hsl(220 20% 15%)',
        surface: 'hsl(220 20% 20%)',
        'text-primary': 'hsl(220 10% 95%)',
        'text-secondary': 'hsl(220 10% 75%)',
        border: 'hsl(220 20% 30%)',
        success: 'hsl(142 76% 36%)',
        danger: 'hsl(0 84% 60%)',
        warning: 'hsl(38 92% 50%)',
      },
      borderRadius: {
        'sm': '6px',
        'md': '10px',
        'lg': '16px',
      },
      spacing: {
        'sm': '8px',
        'md': '12px',
        'lg': '20px',
      },
      boxShadow: {
        'card': '0 6px 18px hsla(0, 0%, 0%, 0.15)',
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
    },
  },
  plugins: [],
}
