import type { Locale } from '@/content/types';

const azMonths = ['yanvar', 'fevral', 'mart', 'aprel', 'may', 'iyun', 'iyul', 'avqust', 'sentyabr', 'oktyabr', 'noyabr', 'dekabr'];

/**
 * 2026-06-17 → "17 iyun 2026" / "17 June 2026" / "17 июня 2026 г."
 * Azerbaijani is done by hand (Intl az support varies between runtimes); en and ru use Intl, which covers them everywhere.
 */
export function formatDate(iso: string, locale: Locale = 'az') {
  const [y, m, d] = iso.split('-').map(Number);
  if (locale === 'az') return `${d} ${azMonths[m - 1]} ${y}`;
  return new Intl.DateTimeFormat(locale === 'ru' ? 'ru-RU' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(Date.UTC(y, m - 1, d));
}

/** News dates may be unknown ('') for archive items supplied without one; unknownLabel comes from the dictionary (common.dateUnknown). */
export const formatNewsDate = (iso: string, locale: Locale, unknownLabel: string) => (iso ? formatDate(iso, locale) : unknownLabel);

export function cx(...parts: (string | false | null | undefined)[]) {
  return parts.filter(Boolean).join(' ');
}

export const isExternal = (href: string) => /^(https?:|mailto:|tel:)/.test(href);
