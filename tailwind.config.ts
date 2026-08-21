/** @type {import('tailwindcss').Config} */

/* Colors, fonts and radii all resolve to the Industry tokens declared in
   src/shared/styles/globals.scss, so a theme swap is a variable swap — no
   `dark:` variants needed for anything token-driven. */

module.exports = {
  darkMode: 'class',
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: 'var(--color-bg)',
        surface: 'var(--color-surface)',
        ink: 'var(--color-text)',
        divider: 'var(--color-divider)',
        accent: {
          DEFAULT: 'var(--color-accent)',
          100: 'var(--color-accent-100)',
          200: 'var(--color-accent-200)',
          300: 'var(--color-accent-300)',
          400: 'var(--color-accent-400)',
          500: 'var(--color-accent-500)',
          600: 'var(--color-accent-600)',
          700: 'var(--color-accent-700)',
          800: 'var(--color-accent-800)',
          900: 'var(--color-accent-900)',
        },
        neutral: {
          100: 'var(--color-neutral-100)',
          200: 'var(--color-neutral-200)',
          300: 'var(--color-neutral-300)',
          400: 'var(--color-neutral-400)',
          500: 'var(--color-neutral-500)',
          600: 'var(--color-neutral-600)',
          700: 'var(--color-neutral-700)',
          800: 'var(--color-neutral-800)',
          900: 'var(--color-neutral-900)',
        },
      },

      fontFamily: {
        heading: ['var(--font-heading)'],
        body: ['var(--font-body)'],
      },

      screens: {
        // Named for what they gate: the nav collapses at 780, the header
        // tagline is dropped at 1160.
        nav: '780px',
        tag: '1160px',
      },

      maxWidth: {
        page: '1320px',
      },

      borderRadius: {
        // The system is square-cornered; these exist only for the rare
        // control that needs the token values.
        sm: 'var(--radius-sm)',
        md: 'var(--radius-md)',
        lg: 'var(--radius-lg)',
      },

      boxShadow: {
        sm: 'var(--shadow-sm)',
        md: 'var(--shadow-md)',
        lg: 'var(--shadow-lg)',
      },
    },
  },
  plugins: [require('tailwindcss-animate')],
};
