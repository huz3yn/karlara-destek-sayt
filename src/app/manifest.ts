import type { MetadataRoute } from 'next';
import { getSite } from '@/lib/content';
import { defaultLocale } from '@/i18n/config';

/** Web app manifest: name and icon when the site is added to a phone's home screen. Only a 150px logo exists, so no 512px icon yet. */
export default async function manifest(): Promise<MetadataRoute.Manifest> {
  const site = await getSite(defaultLocale);
  return {
    name: site.legalName,
    short_name: site.name,
    start_url: '/',
    display: 'standalone',
    background_color: '#ffffff',
    theme_color: '#102B55',
    icons: [{ src: '/brand/icon-192.png', sizes: '192x192', type: 'image/png' }],
  };
}
