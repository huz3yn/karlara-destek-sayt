import type { Locale } from '@/content/types';

/**
 * Azerbaijani is the only implemented locale. English and Russian are prepared:
 * add src/i18n/en.ts / ru.ts with the same shape as az.ts, translated content files,
 * and a [locale] segment (or middleware) that maps /en/... and /ru/... to them.
 * Note: check Cyrillic coverage of the display face (Plus Jakarta Sans) before adding ru.
 */
export const locales: { code: Locale; label: string; ready: boolean }[] = [
  { code: 'az', label: 'Azərbaycan', ready: true },
  { code: 'en', label: 'English', ready: false },
  { code: 'ru', label: 'Русский', ready: false },
];

export const defaultLocale: Locale = 'az';
