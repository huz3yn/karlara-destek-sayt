import type { Config } from 'tailwindcss';

/**
 * Design tokens live in src/styles/tokens.css as CSS variables, so the
 * accessibility toolbar (high contrast, text size) can swap them at runtime.
 * Tailwind only maps names to those variables.
 */
const v = (name: string) => `rgb(var(--${name}) / <alpha-value>)`;

const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    screens: {
      sm: '600px',
      md: '820px',
      lg: '1080px',
      xl: '1320px',
      '2xl': '1560px',
    },
    extend: {
      colors: {
        petrol: {
          DEFAULT: v('c-petrol'),
          700: v('c-petrol-700'),
          800: v('c-petrol-800'),
          900: v('c-petrol-900'),
        },
        aqua: { DEFAULT: v('c-aqua'), soft: v('c-aqua-soft') },
        mint: v('c-mint'),
        paper: v('c-paper'),
        surface: v('c-surface'),
        ink: { DEFAULT: v('c-ink'), soft: v('c-ink-soft'), mute: v('c-ink-mute') },
        line: { DEFAULT: v('c-line'), strong: v('c-line-strong') },
        amber: { DEFAULT: v('c-amber'), deep: v('c-amber-deep') },
        navy: v('c-navy'),
        success: v('c-success'),
        danger: v('c-danger'),
      },
      fontFamily: {
        display: ['var(--font-display)', 'Georgia', 'serif'],
        sans: ['var(--font-sans)', 'system-ui', 'Segoe UI', 'Arial', 'sans-serif'],
      },
      fontSize: {
        // Modular scale, ratio ~1.25 for text, larger steps for display.
        'body-sm': ['0.9375rem', { lineHeight: '1.55' }],
        body: ['1.0625rem', { lineHeight: '1.65' }],
        lead: ['clamp(1.1875rem, 1.05rem + 0.5vw, 1.4375rem)', { lineHeight: '1.5' }],
        h4: ['clamp(1.25rem, 1.1rem + 0.5vw, 1.5rem)', { lineHeight: '1.3' }],
        h3: ['clamp(1.5rem, 1.2rem + 1vw, 2.125rem)', { lineHeight: '1.18' }],
        h2: ['clamp(2.125rem, 1.4rem + 2.6vw, 3.75rem)', { lineHeight: '1.06' }],
        h1: ['clamp(2.75rem, 1.5rem + 4.8vw, 6.25rem)', { lineHeight: '0.98' }],
        mega: ['clamp(3.5rem, 1.2rem + 9vw, 11rem)', { lineHeight: '0.9' }],
      },
      letterSpacing: { tightish: '-0.015em', display: '-0.03em' },
      borderRadius: { sm: '6px', DEFAULT: '10px', lg: '18px', xl: '28px', pill: '999px' },
      maxWidth: { wrap: '1440px', prose: '68ch' },
      spacing: { gutter: 'var(--gutter)', section: 'var(--section-y)' },
      transitionTimingFunction: {
        out: 'cubic-bezier(0.22, 1, 0.36, 1)',
        inout: 'cubic-bezier(0.65, 0, 0.35, 1)',
      },
      boxShadow: {
        lift: '0 18px 40px -24px rgb(var(--c-petrol-900) / 0.45)',
        ring: '0 0 0 1px rgb(var(--c-line))',
      },
    },
  },
  plugins: [],
};

export default config;
