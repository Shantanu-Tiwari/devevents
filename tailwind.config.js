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
        background: 'var(--background)',
        foreground: 'var(--foreground)',
        primary: 'var(--primary)',
        'light-100': 'var(--color-light-100)',
        'light-200': 'var(--color-light-200)',
        'dark-100': 'var(--color-dark-100)',
        'dark-200': 'var(--color-dark-200)',
        'border-dark': 'var(--color-border-dark)',
      },
      fontFamily: {
        'schibsted-grotesk': ['var(--font-schibsted-grotesk)'],
      },
    },
  },
  plugins: [],
}