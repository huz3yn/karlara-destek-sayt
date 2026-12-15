import type { Locale } from '@/content/types';

/**
 * Site languages. AZ is the default (unprefixed addresses); EN and RU live under /en and /ru.
 * Interface text: src/i18n/<code>.ts. Content: src/content/i18n/<code>/. A language with ready: false
 * stays out of the switcher in production, is noindex and is left out of the sitemap and hreflang.
 */
export const locales: { code: Locale; label: string; ready: boolean }[] = [
  { code: 'az', label: 'Azərbaycan', ready: true },
  { code: 'en', label: 'English', ready: true },
  { code: 'ru', label: 'Русский', ready: true },
];

export const defaultLocale: Locale = 'az';

export function isLocale(value: string): value is Locale {
  return locales.some((l) => l.code === value);
}

export function isReady(locale: Locale) {
  return locales.some((l) => l.code === locale && l.ready);
}

/**
 * Locales the language switcher offers: the finished ones, plus unfinished ones in development
 * or when NEXT_PUBLIC_SHOW_DRAFT_LOCALES=true (for reviewing translations before they go live).
 */
export const switcherLocales = locales.filter(
  (l) => l.ready || process.env.NODE_ENV === 'development' || process.env.NEXT_PUBLIC_SHOW_DRAFT_LOCALES === 'true',
);

/** Set by src/middleware.ts so app/global-not-found.tsx knows the language of an unknown address. Pages never read it. */
export const LOCALE_HEADER = 'x-kd-locale';

/** Open Graph locale codes */
export const ogLocale: Record<Locale, string> = { az: 'az_AZ', en: 'en_GB', ru: 'ru_RU' };
