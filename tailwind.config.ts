/** @type {import('tailwindcss').Config} */

/* Colors, fonts, radii and shadows all resolve to the tokens declared in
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
        tile: 'var(--color-tile)',
        ink: 'var(--color-text)',
        muted: 'var(--color-muted)',
        edge: 'var(--color-edge)',
        field: {
          DEFAULT: 'var(--color-field)',
          text: 'var(--color-field-text)',
        },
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
        display: ['var(--font-display)'],
        body: ['var(--font-body)'],
        mono: ['var(--font-mono)'],
      },

      screens: {
        // Named for what they gate: the nav collapses at 860, the header
        // tagline is dropped at 1180.
        nav: '860px',
        tag: '1180px',
      },

      maxWidth: {
        page: '1280px',
      },

      borderRadius: {
        sm: 'var(--radius-sm)',
        md: 'var(--radius-md)',
        lg: 'var(--radius-lg)',
        xl: 'var(--radius-xl)',
        pill: 'var(--radius-pill)',
      },

      boxShadow: {
        hard: 'var(--shadow-hard)',
        'hard-sm': 'var(--shadow-hard-sm)',
        soft: 'var(--shadow-soft)',
        lift: 'var(--shadow-lift)',
      },

      transitionTimingFunction: {
        ease: 'var(--ease)',
        spring: 'var(--spring)',
      },
    },
  },
  plugins: [require('tailwindcss-animate')],
};
