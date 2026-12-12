import type { MetadataRoute } from 'next';
import { getActivities, getNews, getProjects } from '@/lib/content';
import { site } from '@/content/site';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [projects, news, activities] = await Promise.all([getProjects(), getNews(), getActivities()]);
  const staticRoutes = ['', '/haqqimizda', '/fealiyyetimiz', '/layiheler', '/isaret-dili', '/xeberler', '/elaqe', '/qosul'];

  return [
    ...staticRoutes.map((route) => ({
      url: new URL(route || '/', site.url).toString(),
      lastModified: new Date(),
    })),
    ...activities.map((a) => ({
      url: new URL(`/fealiyyetimiz/${a.slug}`, site.url).toString(),
      lastModified: new Date(),
    })),
    ...projects.map((p) => ({
      url: new URL(`/layiheler/${p.slug}`, site.url).toString(),
      lastModified: new Date(),
    })),
    ...news.map((n) => ({
      url: new URL(`/xeberler/${n.slug}`, site.url).toString(),
      lastModified: n.date ? new Date(n.date) : new Date(),
    })),
  ];
}
