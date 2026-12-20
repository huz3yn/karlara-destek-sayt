import 'server-only';
import { cache } from 'react';
import type { Locale } from '@/content/types';
import { notFound } from 'next/navigation';
import { defaultLocale, isLocale } from './config';
import { getDictionary, loadEditedTexts } from './dictionaries';

/**
 * The locale of the current request, for server components.
 * The [locale] layout and every page set it from the route param (setLocale), so pages stay static:
 * nothing here reads headers or cookies. React's cache() keeps one value per request.
 */
const current = cache(() => ({ locale: defaultLocale as Locale }));

export function setLocale(locale: Locale) {
  current().locale = locale;
}

/** Route params of every page under app/[locale]. */
export type LocaleParams = { params: Promise<{ locale: string }> };

/**
 * Reads the locale from the route param and stores it for this request.
 * Call it first in the [locale] layout, in every page and in every generateMetadata:
 * on a client-side navigation Next.js renders the page without its layout.
 */
export async function resolveLocale(params: Promise<{ locale: string }>) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  setLocale(locale);
  // Texts edited in the admin panel, before anything reads the dictionary
  await loadEditedTexts();
  return locale;
}

export function getLocale(): Locale {
  return current().locale;
}

/** The interface dictionary for the current request. Server components only; client components use useT(). */
export function getT() {
  return getDictionary(getLocale());
}
