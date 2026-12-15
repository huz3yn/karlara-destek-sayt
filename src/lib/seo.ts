import type { Metadata, Viewport } from 'next';
import type { Locale } from '@/content/types';
import { getSite } from '@/lib/content';
import { isReady, locales, ogLocale } from '@/i18n/config';
import { getLocale, getT } from '@/i18n/server';
import { fill, localePath } from '@/i18n';

/** Share picture for pages without their own photo (1200x630: festival photo, logo; no text, so one file serves every language). */
const DEFAULT_OG = { url: '/brand/og-default.jpg', width: 1200, height: 630 };

/** Site-wide metadata: the [locale] layout and the global not-found page. */
export async function siteMetadata(locale: Locale): Promise<Metadata> {
  const t = getT();
  const site = await getSite(locale);
  return {
    // A language whose translation is not finished stays out of search results.
    ...(isReady(locale) ? {} : { robots: { index: false, follow: false } }),
    metadataBase: new URL(site.url),
    title: { default: `${site.legalName}`, template: `%s | ${site.name}` },
    description: fill(t.siteDescription, { mission: site.mission }),
    applicationName: site.name,
    openGraph: { siteName: site.legalName, locale: ogLocale[locale], type: 'website', images: [DEFAULT_OG] },
    twitter: { card: 'summary_large_image', images: [DEFAULT_OG.url] },
    // Icons: app/icon.png (32px) and app/apple-icon.png (180px) are picked up by Next; manifest in app/manifest.ts.
  };
}

export const siteViewport: Viewport = {
  themeColor: '#102B55',
  width: 'device-width',
  initialScale: 1,
};

type Args = { title: string; description: string; path: string; image?: string; type?: 'website' | 'article'; publishedTime?: string };

export async function pageMetadata({ title, description, path, image, type = 'website', publishedTime }: Args): Promise<Metadata> {
  const locale = getLocale();
  const site = await getSite(locale);
  const url = new URL(localePath(locale, path), site.url).toString();
  // hreflang: only finished languages, and only once there is more than one. Draft languages are noindex.
  const ready = locales.filter((l) => l.ready);
  const languages =
    ready.length > 1 && isReady(locale)
      ? Object.fromEntries([
          ...ready.map((l) => [l.code, new URL(localePath(l.code, path), site.url).toString()]),
          ['x-default', new URL(path, site.url).toString()],
        ])
      : undefined;
  // A page's openGraph replaces the layout's whole object, so the default picture is repeated here.
  const images = image ? [{ url: image }] : [DEFAULT_OG];
  return {
    title,
    description,
    alternates: { canonical: url, ...(languages ? { languages } : {}) },
    openGraph: {
      title: `${title} | ${site.name}`,
      description,
      url,
      siteName: site.legalName,
      locale: ogLocale[locale],
      type,
      images,
      ...(publishedTime ? { publishedTime } : {}),
    },
    twitter: { card: 'summary_large_image', title: `${title} | ${site.name}`, description, images: images.map((i) => i.url) },
  };
}
