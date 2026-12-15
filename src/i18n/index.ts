import type { Locale } from '@/content/types';
import type { Dictionary, PluralForms } from './az';
import { defaultLocale, locales } from './config';

export type { Dictionary, PluralForms };

// Pure helpers, safe in client components. Dictionaries are loaded by ./dictionaries (server side)
// and handed to the client through I18nProvider, so the browser only receives the active language.

/** Picks the plural form for n (Russian needs one/few/many) and fills in {n}. */
export function plural(locale: Locale, n: number, forms: PluralForms) {
  const rule = new Intl.PluralRules(locale).select(n);
  return (forms[rule] ?? forms.other).replace('{n}', String(n));
}

/**
 * The address of an internal path in a locale. Azerbaijani stays unprefixed (/haqqimizda);
 * other locales get a prefix (/ru/haqqimizda). Slugs are the same in every locale.
 * External links, anchors and protocol-relative URLs pass through unchanged.
 */
export function localePath(locale: Locale, path: string) {
  if (locale === defaultLocale || !path.startsWith('/') || path.startsWith('//')) return path;
  return path === '/' ? `/${locale}` : `/${locale}${path}`;
}

/** The path without its locale prefix: /ru/xeberler gives /xeberler. */
export function stripLocale(path: string) {
  for (const { code } of locales) {
    if (path === `/${code}`) return '/';
    if (path.startsWith(`/${code}/`)) return path.slice(code.length + 1);
  }
  return path;
}

/** Replaces {name} placeholders. */
export function fill(text: string, vars: Record<string, string | number>) {
  return text.replace(/\{(\w+)\}/g, (_, k) => String(vars[k] ?? `{${k}}`));
}
