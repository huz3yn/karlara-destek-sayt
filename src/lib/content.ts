/**
 * Single entry point for content. Pages never import src/content directly.
 * To move to a CMS, replace these functions with fetches that return the
 * same types (src/content/types.ts); the components stay unchanged.
 */
import { activities } from '@/content/activities';
import { projects } from '@/content/projects';
import { news, events, newsCategories } from '@/content/news';
import type { NewsCategory } from '@/content/types';

const byDateDesc = <T extends { date: string }>(a: T, b: T) => b.date.localeCompare(a.date);

export async function getActivities() { return activities; }
export async function getActivity(slug: string) { return activities.find((a) => a.slug === slug) ?? null; }

export async function getProjects() { return projects; }
export async function getProject(slug: string) { return projects.find((p) => p.slug === slug) ?? null; }
export async function getFlagshipProject() { return projects.find((p) => p.flagship) ?? projects[0]; }

export async function getNews(opts: { category?: NewsCategory; limit?: number } = {}) {
  let list = [...news].sort(byDateDesc);
  if (opts.category) list = list.filter((n) => n.category === opts.category);
  return typeof opts.limit === 'number' ? list.slice(0, opts.limit) : list;
}
export async function getNewsItem(slug: string) { return news.find((n) => n.slug === slug) ?? null; }
export async function getRelatedNews(slug: string, project?: string, limit = 3) {
  const list = [...news].sort(byDateDesc).filter((n) => n.slug !== slug);
  const related = project ? list.filter((n) => n.relatedProject === project) : [];
  return [...related, ...list.filter((n) => !related.includes(n))].slice(0, limit);
}
export async function getNewsForProject(project: string) {
  return [...news].sort(byDateDesc).filter((n) => n.relatedProject === project);
}
export async function getEvents() { return [...events].sort(byDateDesc); }
export function getNewsCategories() { return newsCategories; }
