/**
 * Single entry point for content. Pages never import src/content directly.
 * Collections already in the CMS (src/lib/cms.ts: news so far) are read from Payload when it has
 * content and fall back to src/content otherwise; the components see the same types either way.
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
import { cmsActivities, cmsCourses, cmsEvents, cmsFaq, cmsHistory, cmsNews, cmsPartners, cmsPlatforms, cmsProjects, cmsSite, cmsTeam, mergeSite, pagePhotos, siteChannels } from '@/lib/cms';
import { defaultLocale } from '@/i18n/config';
import { getOverlay, localizeMedia, overlay, overlayBySlug } from '@/content/i18n';
import { switcherLocales } from '@/i18n/config';
import { courseStatus } from '@/components/courses/courseStatus';
import type { Activity, Course, EventItem, Locale, NewsCategory, NewsItem, PartnerOrg, Platform, Project } from '@/content/types';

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
/** The built-in content in one language, never the CMS: the seed route copies it into Payload. */
export function builtInContent(locale: Locale) {
  return content(locale);
}
function content(locale: Locale) {
  let c = built.get(locale);
  if (!c) built.set(locale, (c = build(locale)));
  return c;
}

// From the admin panel (Payload) when it has content, otherwise built in (src/lib/cms.ts explains the fallback)
const activitiesOf = async (l: Locale) => (await cmsActivities(l)) ?? content(l).activities;
const projectsOf = async (l: Locale) => (await cmsProjects(l)) ?? content(l).projects;
const eventsOf = async (l: Locale) => (await cmsEvents(l)) ?? content(l).events;

export async function getActivities(locale: Locale) { return activitiesOf(locale); }
/** Links into jestdili.az (sections and topic categories; the site itself is Azerbaijani). */
export async function getJestdiliLinks(locale: Locale) { return content(locale).jestdili; }
export async function getActivity(locale: Locale, slug: string) { return (await activitiesOf(locale)).find((a) => a.slug === slug) ?? null; }

export async function getProjects(locale: Locale) { return projectsOf(locale); }
export async function getProject(locale: Locale, slug: string) { return (await projectsOf(locale)).find((p) => p.slug === slug) ?? null; }
export async function getFlagshipProject(locale: Locale) { const list = await projectsOf(locale); return list.find((p) => p.flagship) ?? list[0]; }

/** News from the admin panel (Payload) when it has any, otherwise the built-in list */
async function newsOf(locale: Locale) {
  return (await cmsNews(locale)) ?? content(locale).news;
}

export async function getNews(locale: Locale, opts: { category?: NewsCategory; limit?: number } = {}) {
  let list = await newsOf(locale);
  if (opts.category) list = list.filter((n) => n.category === opts.category);
  return typeof opts.limit === 'number' ? list.slice(0, opts.limit) : [...list];
}
export async function getNewsItem(locale: Locale, slug: string) { return (await newsOf(locale)).find((n) => n.slug === slug) ?? null; }
export async function getRelatedNews(locale: Locale, slug: string, project?: string, limit = 3) {
  const list = (await newsOf(locale)).filter((n) => n.slug !== slug);
  const related = project ? list.filter((n) => n.relatedProject === project) : [];
  return [...related, ...list.filter((n) => !related.includes(n))].slice(0, limit);
}
export async function getNewsForProject(locale: Locale, project: string) {
  return (await newsOf(locale)).filter((n) => n.relatedProject === project);
}
export async function getSite(locale: Locale) {
  const d = await cmsSite(locale);
  return d ? mergeSite(content(locale).site, d) : content(locale).site;
}
export async function getTeam(locale: Locale) { return (await cmsTeam(locale)) ?? content(locale).team; }
export async function getContactChannels(locale: Locale) {
  const d = await cmsSite(locale);
  return d?.contactChannels?.length ? siteChannels(d) : content(locale).contactChannels;
}
/** Office address and map position; null while unpublished. Not translated (street names stay as written). */
export async function getAddress() {
  const a = (await cmsSite(defaultLocale))?.address;
  if (a?.street && a.city && typeof a.lat === 'number' && typeof a.lng === 'number') {
    return { street: a.street, district: a.district ?? '', city: a.city, lat: a.lat, lng: a.lng };
  }
  return address;
}
/** Source citations (titles stay in their original language, so the same for every locale) */
export async function getSources() { return S; }
export async function getOrgHistoryIntro(locale: Locale) {
  const i = (await cmsSite(locale))?.historyIntro;
  return i?.title ? { title: i.title, lead: i.lead, note: i.note, allNews: i.allNews } : content(locale).historyIntro;
}
export async function getPlatforms(locale: Locale) { return (await cmsPlatforms(locale)) ?? content(locale).platforms; }
export async function getPartners(locale: Locale) { return (await cmsPartners(locale)) ?? content(locale).partners; }
export async function getOrgHistory(locale: Locale) { return (await cmsHistory(locale)) ?? content(locale).history; }
export async function getInvolvementFaq(locale: Locale) { return (await cmsFaq(locale)) ?? content(locale).involvementFaq; }
/** Named photographs (M: site photos, NM: news photos) with alt text in the locale. */
export async function getMedia(locale: Locale) {
  const { M, NM } = content(locale).media;
  const d = await cmsSite(locale);
  if (!d) return { M, NM };
  // Photos chosen in the admin panel (Site information → Page photos) replace the built-in ones
  const p = pagePhotos(d);
  return {
    M: { ...M, festivalApplause: p.heroLarge ?? M.festivalApplause, festivalBlueDance: p.heroSmall ?? M.festivalBlueDance, festivalStage: p.aboutPhoto ?? M.festivalStage, festivalEnsemble: p.joinPhoto ?? M.festivalEnsemble },
    NM: { ...NM, jd2024Award: p.projectsFlagship ?? NM.jd2024Award, jdHall: p.flagshipHero ?? NM.jdHall },
  };
}
export async function getEvents(locale: Locale) { return [...(await eventsOf(locale))].sort(byDateDesc); }

/** One content field in every language a visitor can switch to, for <Stable> (buttons whose label comes from content). */
export async function contentVariants<T>(get: (locale: Locale) => Promise<T>, pick: (x: T) => string | undefined) {
  const values = await Promise.all(switcherLocales.map(async (l) => pick(await get(l.code))));
  return [...new Set(values.filter((v): v is string => Boolean(v)))];
}

/** Events on or after today, soonest first. Empty most of the time. */
/**
 * Sign language course groups, entered in the admin panel (Kurslar). There is no built-in list: without the
 * database, or before the first group is entered, the site shows no groups (no placeholder offers).
 * A group without its own WhatsApp number uses the site's.
 */
export async function getCourses(locale: Locale): Promise<Course[]> {
  const list = (await cmsCourses(locale)) ?? [];
  if (!list.length) return [];
  const wa = (await getContactChannels(locale)).find((c) => c.kind === 'whatsapp')?.href.replace(/\D/g, '') ?? '';
  return list.map((c) => ({ ...c, whatsapp: c.whatsapp || wa })).sort((a, b) => a.start.localeCompare(b.start));
}
/** Groups still taking registrations, nearest first */
export async function getOpenCourses(locale: Locale) {
  return (await getCourses(locale)).filter((c) => courseStatus(c) !== 'closed');
}

export async function getUpcomingEvents(locale: Locale) {
  const today = new Date().toISOString().slice(0, 10);
  return (await eventsOf(locale)).filter((e) => e.date >= today).sort((a, b) => a.date.localeCompare(b.date));
}
