import 'server-only';
import type { Locale, Media } from '@/content/types';
import type { ContentOverlay, DeepPartial } from './types';
import { en } from './en/index';
import { ru } from './ru/index';

export type { ContentOverlay };

const overlays: Partial<Record<Locale, ContentOverlay>> = { en, ru };

export function getOverlay(locale: Locale): ContentOverlay {
  return overlays[locale] ?? {};
}

const isObject = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null && !Array.isArray(v);

/** Lays patch over base: objects field by field, arrays element by element, text replaced. */
export function overlay<T>(base: T, patch: DeepPartial<NoInfer<T>> | undefined): T {
  if (patch === undefined || patch === null) return base;
  if (Array.isArray(base)) {
    const p = patch as unknown as unknown[];
    return base.map((item, i) => overlay(item, p[i] as never)) as T;
  }
  if (isObject(base) && isObject(patch)) {
    const out: Record<string, unknown> = { ...base };
    for (const [k, v] of Object.entries(patch)) out[k] = k in base ? overlay((base as Record<string, unknown>)[k], v as never) : v;
    return out as T;
  }
  return patch as T;
}

/** A list keyed by slug, each item with its own patch. */
export function overlayBySlug<T extends { slug: string }>(list: readonly T[], patches: Record<string, DeepPartial<T>> | undefined): T[] {
  return patches ? list.map((item) => overlay(item, patches[item.slug])) : [...list];
}

/**
 * Replaces alt and context of every image inside value (found by src), however deeply nested.
 * Server side only (this module is server-only): client components get localized media as props.
 */
export function localizeMedia<T>(value: T, locale: Locale): T {
  const media = getOverlay(locale).media;
  if (!media) return value;
  const walk = (v: unknown): unknown => {
    if (Array.isArray(v)) return v.map(walk);
    if (!isObject(v)) return v;
    const out: Record<string, unknown> = {};
    for (const [k, x] of Object.entries(v)) out[k] = walk(x);
    const patch = typeof v.src === 'string' && typeof v.alt === 'string' ? media[v.src] : undefined;
    return patch ? { ...out, ...patch } : out;
  };
  return walk(value) as T;
}

export type { Media };
