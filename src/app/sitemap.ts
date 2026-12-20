import type { MetadataRoute } from 'next';
import { getActivities, getNews, getProjects } from '@/lib/content';
import { site } from '@/content/site';
import { defaultLocale, locales } from '@/i18n/config';
import { localePath } from '@/i18n';

/** Every page in every finished language. Unfinished languages are noindex and stay out. */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // Slugs and dates are the same in every language, so the Azerbaijani lists serve them all.
  const [projects, news, activities] = await Promise.all([getProjects(defaultLocale), getNews(defaultLocale), getActivities(defaultLocale)]);
  const staticRoutes = ['', '/haqqimizda', '/fealiyyetimiz', '/layiheler', '/terefdaslar', '/xeberler', '/elaqe', '/qosul', '/dersler'];
  const ready = locales.filter((l) => l.ready);

  const pages: { path: string; lastModified: Date }[] = [
    ...staticRoutes.map((route) => ({ path: route || '/', lastModified: new Date() })),
    ...activities.map((a) => ({ path: `/fealiyyetimiz/${a.slug}`, lastModified: new Date() })),
    ...projects.map((p) => ({ path: `/layiheler/${p.slug}`, lastModified: new Date() })),
    ...news.map((n) => ({ path: `/xeberler/${n.slug}`, lastModified: n.date ? new Date(n.date) : new Date() })),
  ];

  return ready.flatMap((l) =>
    pages.map(({ path, lastModified }) => ({
      url: new URL(localePath(l.code, path), site.url).toString(),
      lastModified,
    })),
  );
}
