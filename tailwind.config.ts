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
        navy: { DEFAULT: v('c-navy'), 950: v('c-navy-950'), 700: v('c-navy-700') },
        ocean: { DEFAULT: v('c-ocean'), 700: v('c-ocean-700') },
        electric: v('c-electric'),
        sky: v('c-sky'),
        ice: v('c-ice'),
        cloud: v('c-cloud'),
        surface: v('c-surface'),
        ink: { DEFAULT: v('c-ink'), soft: v('c-ink-soft'), mute: v('c-ink-mute') },
        line: { DEFAULT: v('c-line'), strong: v('c-line-strong') },
        warn: { DEFAULT: v('c-warn'), bg: v('c-warn-bg') },
        success: v('c-success'),
        danger: v('c-danger'),
      },
      backgroundImage: {
        deep: 'var(--grad-deep)',
        'ocean-grad': 'var(--grad-ocean)',
        signal: 'var(--grad-signal)',
        'ice-grad': 'var(--grad-ice)',
      },
      fontFamily: {
        // Plus Jakarta Sans for headings (Manrope has no capital Ə), Inter for text and interface.
        display: ['var(--font-display)', 'Inter', 'system-ui', 'Segoe UI', 'Arial', 'sans-serif'],
        sans: ['var(--font-sans)', 'system-ui', 'Segoe UI', 'Arial', 'sans-serif'],
      },
      fontSize: {
        'body-sm': ['0.9375rem', { lineHeight: '1.55' }],
        body: ['1.0625rem', { lineHeight: '1.65' }],
        lead: ['clamp(1.0625rem, 1rem + 0.3vw, 1.25rem)', { lineHeight: '1.55' }],
        h4: ['clamp(1.125rem, 1.06rem + 0.3vw, 1.25rem)', { lineHeight: '1.3' }],
        h3: ['clamp(1.3125rem, 1.15rem + 0.6vw, 1.625rem)', { lineHeight: '1.22' }],
        h2: ['clamp(1.75rem, 1.35rem + 1.5vw, 2.625rem)', { lineHeight: '1.12' }],
        h1: ['clamp(2rem, 1.45rem + 2.1vw, 3.25rem)', { lineHeight: '1.06' }],
        mega: ['clamp(2.25rem, 1.55rem + 2.6vw, 3.75rem)', { lineHeight: '1.04' }],
      },
      letterSpacing: { tightish: '-0.01em', display: '-0.02em' },
      borderRadius: { sm: '6px', DEFAULT: '10px', md: '14px', lg: '20px', xl: '28px', pill: '999px' },
      maxWidth: { wrap: '1440px', prose: '68ch' },
      spacing: { gutter: 'var(--gutter)', section: 'var(--section-y)' },
      transitionTimingFunction: {
        out: 'cubic-bezier(0.22, 1, 0.36, 1)',
        inout: 'cubic-bezier(0.65, 0, 0.35, 1)',
      },
      boxShadow: {
        lift: '0 24px 48px -28px rgb(var(--c-navy) / 0.55)',
        glow: '0 18px 40px -22px rgb(var(--c-ocean) / 0.6)',
        header: '0 1px 0 rgb(var(--c-line)), 0 12px 30px -24px rgb(var(--c-navy) / 0.5)',
        ring: '0 0 0 1px rgb(var(--c-line))',
      },
    },
  },
  plugins: [],
};

export default config;
