import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        emerald: {
          brand: '#123F3C',
          deep: '#0D302E',
          soft: '#1B524E',
          border: '#3C6662',
        },
        cashmere: {
          blush: '#E8CCB6',
          blushHover: '#DFBCA0',
          sand: '#CDBBA4',
          bronze: '#8A5A3C',
          bronzeHover: '#734930',
        },
        ivory: {
          DEFAULT: '#F6F1E9',
          soft: '#EDE9E1',
          card: '#FFFFFF',
        },
        ink: {
          DEFAULT: '#123F3B',
          body: '#4D5956',
          muted: '#6A736F',
        },
      },
      fontFamily: {
        serif: ['var(--font-cormorant)', 'var(--font-ethiopic-serif)', 'var(--font-arabic-serif)', 'Georgia', 'serif'],
        sans: ['var(--font-jakarta)', 'var(--font-ethiopic-sans)', 'var(--font-arabic-sans)', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        editorial: '0 20px 50px -15px rgba(18, 63, 60, 0.08)',
        card: '0 8px 30px -10px rgba(18, 63, 60, 0.06)',
      },
      keyframes: {
        glint: {
          '0%, 100%': { opacity: '0.45', transform: 'scale(0.92) rotate(0deg)' },
          '50%': { opacity: '1', transform: 'scale(1.06) rotate(8deg)' },
        },
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(14px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        glint: 'glint 4.5s ease-in-out infinite',
        fadeUp: 'fadeUp 0.65s cubic-bezier(0.22, 1, 0.36, 1) forwards',
      },
    },
  },
  plugins: [],
};

export default config;
