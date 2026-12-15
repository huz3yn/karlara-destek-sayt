/**
 * Language-stable labels: a control reserves the width of its longest translation, so switching
 * languages does not move the controls around it (header, button rows, filters, form choices).
 * Only languages a visitor can switch to count (config.switcherLocales): with one language
 * offered, nothing is reserved and the page renders exactly as before.
 */

import type { Dictionary } from './az';

/** Dotted path of every plain string in the dictionary, e.g. 'nav.join'. */
type Leaves<T, P extends string = ''> = {
  [K in keyof T & string]: T[K] extends string ? `${P}${K}` : T[K] extends readonly unknown[] ? never : T[K] extends object ? Leaves<T[K], `${P}${K}.`> : never;
}[keyof T & string];
export type DictKey = Leaves<Dictionary>;

/** Interface strings used inside client components (StableK), sent to them through I18nProvider. `*` matches one level. */
export const clientStableKeys = [
  'brand.type',
  'nav.*',
  'home.heroCta',
  'home.heroJoin',
  'news.all',
  'news.categories.*',
  'forms.kinds.*.title',
  'forms.kinds.*.choices.*',
  'forms.signLevels.*',
  'forms.submit',
  'forms.sending',
  'forms.newMessage',
  'common.copyLink',
  'common.copied',
  'common.share',
  'error.retry',
  'notFound.home',
] as const;

/** Variants of one string by its dotted dictionary path, e.g. 'nav.join' → ['Bizə qoşul', 'Get involved', 'Присоединиться']. */
export type VariantMap = Record<string, string[]>;

export function getPath(obj: unknown, path: string): unknown {
  return path.split('.').reduce<unknown>((o, k) => (o && typeof o === 'object' ? (o as Record<string, unknown>)[k] : undefined), obj);
}

/** Expands `*` in a key pattern against an object, returning the concrete string paths. */
export function expandKey(obj: unknown, pattern: string): string[] {
  const parts = pattern.split('.');
  const walk = (o: unknown, i: number, prefix: string[]): string[] => {
    if (i === parts.length) return typeof o === 'string' ? [prefix.join('.')] : [];
    if (!o || typeof o !== 'object') return [];
    const keys = parts[i] === '*' ? Object.keys(o) : [parts[i]];
    return keys.flatMap((k) => walk((o as Record<string, unknown>)[k], i + 1, [...prefix, k]));
  };
  return walk(obj, 0, []);
}
