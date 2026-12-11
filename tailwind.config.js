/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          950: '#041638', // Deep Navy
          900: '#082567', // Primary Royal Navy
          800: '#123A78', // Secondary Navy
          700: '#1a4993',
          600: '#265fb8',
        },
        silver: {
          50: '#F9FAFB',
          100: '#F3F4F6', // Platinum
          200: '#E7E9ED', // Light Silver
          300: '#D1D5DB',
          400: '#C0C0C0', // Metallic Silver
          500: '#9CA3AF',
          600: '#777D89', // Muted Grey
        },
        charcoal: '#252A34',
        pureWhite: '#FFFFFF',
      },
      fontFamily: {
        serif: ['var(--font-cormorant)', 'Cormorant Garamond', 'Playfair Display', 'serif'],
        sans: ['var(--font-jakarta)', 'Plus Jakarta Sans', 'sans-serif'],
      },
      backgroundImage: {
        'silver-gradient': 'linear-gradient(135deg, #F3F4F6 0%, #C0C0C0 50%, #E7E9ED 100%)',
        'navy-gradient': 'linear-gradient(180deg, #041638 0%, #082567 50%, #041638 100%)',
        'navy-radial': 'radial-gradient(circle at center, #123A78 0%, #082567 60%, #041638 100%)',
      },
      boxShadow: {
        'subtle-silver': '0 4px 20px -2px rgba(192, 192, 192, 0.15)',
        'luxury-card': '0 10px 30px -10px rgba(4, 22, 56, 0.08)',
        'luxury-glow': '0 0 35px rgba(192, 192, 192, 0.25)',
      }
    },
  },
  plugins: [],
};
