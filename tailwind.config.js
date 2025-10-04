/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'royal-blue': '#0A2342',
        'deep-navy': '#0B1B2B',
        'charcoal': '#1A1A1A',
        'gold': '#D4AF37',
        'off-white': '#F5F7FA',
      },
      fontFamily: {
        'playfair': ['var(--font-playfair-display)', 'serif'],
        'montserrat': ['var(--font-montserrat)', 'sans-serif'],
      },
    },
  },
}
