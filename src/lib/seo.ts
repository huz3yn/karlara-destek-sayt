import type { Metadata } from 'next';
import { site } from '@/content/site';

type Args = { title: string; description: string; path: string; image?: string; type?: 'website' | 'article'; publishedTime?: string };

export function pageMetadata({ title, description, path, image, type = 'website', publishedTime }: Args): Metadata {
  const url = new URL(path, site.url).toString();
  const images = image ? [{ url: image }] : undefined;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: `${title} | ${site.name}`,
      description,
      url,
      siteName: site.legalName,
      locale: 'az_AZ',
      type,
      ...(images ? { images } : {}),
      ...(publishedTime ? { publishedTime } : {}),
    },
    twitter: { card: 'summary_large_image', title: `${title} | ${site.name}`, description },
  };
}
