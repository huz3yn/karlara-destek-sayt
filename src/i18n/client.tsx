'use client';

import { createContext, useContext } from 'react';
import type { Locale } from '@/content/types';
import { az, type Dictionary } from './az';
import { defaultLocale } from './config';
import type { VariantMap } from './stable';

const I18nContext = createContext<{ locale: Locale; t: Dictionary; variants: VariantMap }>({ locale: defaultLocale, t: az, variants: {} });

/**
 * Gives client components the locale and its dictionary, chosen on the server (SiteShell).
 * The dictionary arrives as a prop, so the browser bundle holds no other language.
 * variants: the few labels that keep one width across languages (see ./stable.ts).
 */
export function I18nProvider({ locale, t, variants, children }: { locale: Locale; t: Dictionary; variants: VariantMap; children: React.ReactNode }) {
  return <I18nContext.Provider value={{ locale, t, variants }}>{children}</I18nContext.Provider>;
}

export const useT = () => useContext(I18nContext).t;
export const useLocale = () => useContext(I18nContext).locale;
/** Translations of client-side labels by dictionary path (clientStableKeys), for <Stable>. */
export const useVariants = () => useContext(I18nContext).variants;
