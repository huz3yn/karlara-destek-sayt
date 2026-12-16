/**
 * Single entry point for content. Pages never import src/content directly.
 * To move to a CMS, replace these functions with fetches that return the
 * same types (src/content/types.ts); the components stay unchanged.
 *
 * Every getter takes the locale. Azerbaijani is the original; other languages lay their
 * text over it (src/content/i18n), and anything not yet translated shows in Azerbaijani.
 */
import 'server-only';
import { activities } from '@/content/activities';
import { projects } from '@/content/projects';
import { news, events } from '@/content/news';
import { orgHistory, orgHistoryIntro } from '@/content/history';
import { partnerOrgs } from '@/content/partners';
import { platforms } from '@/content/platforms';
import { site, team, contactChannels, address } from '@/content/site';
import { involvementFaq, jestdiliLinks } from '@/content/sign-language';
import { M, NM } from '@/content/media';
import { S } from '@/content/sources';
import { getOverlay, localizeMedia, overlay, overlayBySlug } from '@/content/i18n';
import { switcherLocales } from '@/i18n/config';
import type { Activity, EventItem, Locale, NewsCategory, NewsItem, PartnerOrg, Platform, Project } from '@/content/types';

const byDateDesc = <T extends { date: string }>(a: T, b: T) => b.date.localeCompare(a.date);

function build(locale: Locale) {
  const o = getOverlay(locale);
  const L = <T,>(v: T) => localizeMedia(v, locale);
  return {
    site: overlay(site, o.site as never),
    team: overlay(team, o.team),
    contactChannels: overlay(contactChannels, o.contactChannels),
    activities: L(overlayBySlug<Activity>(activities, o.activities)),
    projects: L(overlayBySlug<Project>(projects, o.projects)),
    news: L(overlayBySlug<NewsItem>(news, o.news)).sort(byDateDesc),
    events: L(overlayBySlug<EventItem>(events, o.events)),
    partners: overlayBySlug<PartnerOrg>(partnerOrgs, o.partners),
    platforms: L(overlayBySlug<Platform>(platforms, o.platforms)),
    history: overlay(orgHistory, o.history),
    historyIntro: overlay(orgHistoryIntro, o.historyIntro as never),
    involvementFaq: overlay(involvementFaq, o.involvementFaq),
    jestdili: { ...jestdiliLinks, categories: overlay(jestdiliLinks.categories, o.jestdiliCategories) },
    media: { M: L(M), NM: L(NM) },
  };
}

// Built once per language, so every getter hands out the same objects (getRelatedNews compares by identity).
const built = new Map<Locale, ReturnType<typeof build>>();
function content(locale: Locale) {
  let c = built.get(locale);
  if (!c) built.set(locale, (c = build(locale)));
  return c;
}

export async function getActivities(locale: Locale) { return content(locale).activities; }
/** Links into jestdili.az (sections and topic categories; the site itself is Azerbaijani). */
export async function getJestdiliLinks(locale: Locale) { return content(locale).jestdili; }
export async function getActivity(locale: Locale, slug: string) { return content(locale).activities.find((a) => a.slug === slug) ?? null; }

export async function getProjects(locale: Locale) { return content(locale).projects; }
export async function getProject(locale: Locale, slug: string) { return content(locale).projects.find((p) => p.slug === slug) ?? null; }
export async function getFlagshipProject(locale: Locale) { const list = content(locale).projects; return list.find((p) => p.flagship) ?? list[0]; }

export async function getNews(locale: Locale, opts: { category?: NewsCategory; limit?: number } = {}) {
  let list = content(locale).news;
  if (opts.category) list = list.filter((n) => n.category === opts.category);
  return typeof opts.limit === 'number' ? list.slice(0, opts.limit) : [...list];
}
export async function getNewsItem(locale: Locale, slug: string) { return content(locale).news.find((n) => n.slug === slug) ?? null; }
export async function getRelatedNews(locale: Locale, slug: string, project?: string, limit = 3) {
  const list = content(locale).news.filter((n) => n.slug !== slug);
  const related = project ? list.filter((n) => n.relatedProject === project) : [];
  return [...related, ...list.filter((n) => !related.includes(n))].slice(0, limit);
}
export async function getNewsForProject(locale: Locale, project: string) {
  return content(locale).news.filter((n) => n.relatedProject === project);
}
export async function getSite(locale: Locale) { return content(locale).site; }
export async function getTeam(locale: Locale) { return content(locale).team; }
export async function getContactChannels(locale: Locale) { return content(locale).contactChannels; }
/** Office address and map position; null while unpublished. Not translated (street names stay as written). */
export async function getAddress() { return address; }
/** Source citations (titles stay in their original language, so the same for every locale) */
export async function getSources() { return S; }
export async function getOrgHistoryIntro(locale: Locale) { return content(locale).historyIntro; }
export async function getPlatforms(locale: Locale) { return content(locale).platforms; }
export async function getPartners(locale: Locale) { return content(locale).partners; }
export async function getOrgHistory(locale: Locale) { return content(locale).history; }
export async function getInvolvementFaq(locale: Locale) { return content(locale).involvementFaq; }
/** Named photographs (M: site photos, NM: news photos) with alt text in the locale. */
export async function getMedia(locale: Locale) { return content(locale).media; }
export async function getEvents(locale: Locale) { return [...content(locale).events].sort(byDateDesc); }

/** One content field in every language a visitor can switch to, for <Stable> (buttons whose label comes from content). */
export async function contentVariants<T>(get: (locale: Locale) => Promise<T>, pick: (x: T) => string | undefined) {
  const values = await Promise.all(switcherLocales.map(async (l) => pick(await get(l.code))));
  return [...new Set(values.filter((v): v is string => Boolean(v)))];
}

/** Events on or after today, soonest first. Empty most of the time. */
export async function getUpcomingEvents(locale: Locale) {
  const today = new Date().toISOString().slice(0, 10);
  return content(locale).events.filter((e) => e.date >= today).sort((a, b) => a.date.localeCompare(b.date));
}
