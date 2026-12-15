import type { Locale } from '@/content/types';
import { az, type Dictionary } from './az';
import { en } from './en';
import { ru } from './ru';
import { switcherLocales } from './config';
import { clientStableKeys, expandKey, getPath, type VariantMap } from './stable';

/**
 * Interface dictionaries. Whether a language is offered to visitors is decided by config.ts (ready).
 * Server side only (pages, layouts, the forms API): client components get theirs from I18nProvider.
 */
const dictionaries: Record<Locale, Dictionary> = { az, en, ru };

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale] ?? az;
}

/** The same interface string in every language a visitor can switch to (see ./stable.ts). */
export function variantsOf(pick: (t: Dictionary) => string): string[] {
  return [...new Set(switcherLocales.map((l) => pick(getDictionary(l.code))))];
}

/** Variants for the client-side keys, handed to I18nProvider. Empty when only one language is offered. */
export function clientVariantMap(): VariantMap {
  if (switcherLocales.length < 2) return {};
  const paths = clientStableKeys.flatMap((k) => expandKey(az, k));
  return Object.fromEntries(
    paths.map((p) => [p, [...new Set(switcherLocales.map((l) => String(getPath(getDictionary(l.code), p))))]]),
  );
}
