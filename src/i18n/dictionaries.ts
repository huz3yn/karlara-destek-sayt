import { cache } from 'react';
import type { Locale } from '@/content/types';
import { cmsTexts } from '@/lib/cms';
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

/**
 * Texts edited in the admin panel ("Sayt yazıları") laid over the built-in ones, once per request.
 * resolveLocale() loads them before anything renders; getDictionary() stays synchronous.
 */
const edited = cache(() => ({ merged: null as Record<Locale, Dictionary> | null, loading: null as Promise<void> | null }));

function setPath(obj: Record<string, unknown>, path: string, value: string) {
  const parts = path.split('.');
  let o: Record<string, unknown> | unknown[] = obj;
  for (let i = 0; i < parts.length - 1; i++) {
    const next = (o as Record<string, unknown>)[parts[i]];
    if (!next || typeof next !== 'object') return; // a key that no longer exists in the code: ignored
    o = next as Record<string, unknown>;
  }
  const last = parts[parts.length - 1];
  if (typeof (o as Record<string, unknown>)[last] === 'string') (o as Record<string, unknown>)[last] = value;
}

export function loadEditedTexts(): Promise<void> {
  const state = edited();
  state.loading ??= (async () => {
    const texts = await cmsTexts();
    if (!texts) return;
    const merged = Object.fromEntries(
      (Object.keys(dictionaries) as Locale[]).map((l) => [l, structuredClone(dictionaries[l]) as Dictionary]),
    ) as Record<Locale, Dictionary>;
    for (const [key, byLocale] of Object.entries(texts)) {
      for (const [l, v] of Object.entries(byLocale)) if (merged[l as Locale] && v) setPath(merged[l as Locale] as never, key, v);
    }
    state.merged = merged;
  })();
  return state.loading;
}

export function getDictionary(locale: Locale): Dictionary {
  return edited().merged?.[locale] ?? dictionaries[locale] ?? az;
}

/** Every text key with its built-in wording per language, for the admin panel's seed (/api/seed) */
export function builtInTexts(): { key: string; group: string; text: Record<Locale, string> }[] {
  const out: { key: string; group: string; text: Record<Locale, string> }[] = [];
  const walk = (o: unknown, path: string) => {
    if (typeof o === 'string') {
      const at = (d: Dictionary) => path.split('.').reduce<unknown>((x, k) => (x && typeof x === 'object' ? (x as Record<string, unknown>)[k] : undefined), d);
      out.push({ key: path, group: path.split('.')[0], text: { az: o, en: String(at(en) ?? ''), ru: String(at(ru) ?? '') } });
    } else if (o && typeof o === 'object') for (const [k, v] of Object.entries(o)) walk(v, path ? `${path}.${k}` : k);
  };
  walk(az, '');
  return out;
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
