import type { Metadata, Viewport } from 'next';
import { headers } from 'next/headers';
import { SiteShell } from '@/components/layout/SiteShell';
import { NotFoundView } from '@/components/layout/NotFoundView';
import { defaultLocale, isLocale, LOCALE_HEADER } from '@/i18n/config';
import { setLocale } from '@/i18n/server';
import { loadEditedTexts } from '@/i18n/dictionaries';
import { siteMetadata, siteViewport } from '@/lib/seo';

/**
 * Any address that matches no page, in any language. It renders outside every layout,
 * so it draws the whole document itself, with status 404.
 * It has no route params: the language comes from the header src/middleware.ts sets from the address.
 */
async function requestLocale() {
  const value = (await headers()).get(LOCALE_HEADER) ?? '';
  const locale = isLocale(value) ? value : defaultLocale;
  setLocale(locale);
  await loadEditedTexts();
  return locale;
}

export async function generateMetadata(): Promise<Metadata> {
  return siteMetadata(await requestLocale());
}

export const viewport: Viewport = siteViewport;

export default async function GlobalNotFound() {
  const locale = await requestLocale();
  return (
    <SiteShell locale={locale}>
      <NotFoundView />
    </SiteShell>
  );
}
