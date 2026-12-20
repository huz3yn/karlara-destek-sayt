/**
 * Checks the content translations (src/content/i18n/<lang>/*.ts) against the Azerbaijani originals.
 *   node scripts/check-i18n.mjs            all languages
 *   node scripts/check-i18n.mjs ru --list  also list every untranslated text field
 * Errors (exit 1): a slug or field that does not exist in the original, an array whose length
 * differs from the original (overlay() matches arrays by position), an image src that is not used.
 * Report: how many text fields are still untranslated (they show in Azerbaijani).
 */
// jiti (already installed with Tailwind) runs the TypeScript content files directly.
import jitiFactory from 'jiti';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const jiti = jitiFactory(fileURLToPath(import.meta.url), { alias: { '@': `${root}src` } });
const load = async (p) => jiti(`${root}src/${p}`);

const [{ activities }, { projects }, { news, events }, { orgHistory, orgHistoryIntro }, { partnerOrgs }, { platforms }, { site, team, contactChannels }, { involvementFaq, jestdiliLinks }, { M, NM }] =
  await Promise.all(['content/activities.ts', 'content/projects.ts', 'content/news.ts', 'content/history.ts', 'content/partners.ts', 'content/platforms.ts', 'content/site.ts', 'content/sign-language.ts', 'content/media.ts'].map(load));

/** Fields that are not translated: identifiers, links, dates, numbers, sources. */
const NOT_TEXT = new Set(['slug', 'href', 'url', 'src', 'date', 'status', 'sources', 'source', 'width', 'height', 'focus', 'kind', 'owner', 'theme', 'category', 'relatedProject', 'relatedProjects', 'relatedNews', 'accessed', 'flagship', 'group', 'externalUrl', 'onHome', 'lat', 'lng', 'value', 'handle', 'id', 'year', 'domainWarning', 'newsSlug', 'projectStatus', 'name', 'englishName', 'shortName', 'people']);

/** Organisation names are translated (official English or Russian names); people and products keep theirs. */
const skip = (k, path) => NOT_TEXT.has(k) && !(k === 'name' && /^(partners\.[^.]+|team\[\d+\])$/.test(path)) && !(k === 'value' && /\.facts\[\d+\]$/.test(path));

const bySlug = (list) => Object.fromEntries(list.map((x) => [x.slug, x]));
const base = {
  site, team, contactChannels, history: orgHistory, historyIntro: orgHistoryIntro, involvementFaq, jestdiliCategories: jestdiliLinks.categories,
  activities: bySlug(activities), projects: bySlug(projects), news: bySlug(news), events: bySlug(events), partners: bySlug(partnerOrgs), platforms: bySlug(platforms),
};
const slugSections = new Set(['activities', 'projects', 'news', 'events', 'partners', 'platforms']);

// every image in the content, by src
const srcs = new Set();
const collectSrc = (v) => { if (Array.isArray(v)) v.forEach(collectSrc); else if (v && typeof v === 'object') { if (typeof v.src === 'string' && typeof v.alt === 'string') srcs.add(v.src); Object.values(v).forEach(collectSrc); } };
collectSrc([M, NM, activities, projects, news, events, platforms]);
const imageAlt = (src) => { let found; const walk = (v) => { if (found) return; if (Array.isArray(v)) v.forEach(walk); else if (v && typeof v === 'object') { if (v.src === src && typeof v.alt === 'string') found = v; else Object.values(v).forEach(walk); } }; walk([M, NM, activities, projects, news, events, platforms]); return found; };

const args = process.argv.slice(2);
const langs = args.filter((a) => !a.startsWith('--'));
const list = args.includes('--list');
let failed = false;

for (const lang of langs.length ? langs : ['en', 'ru']) {
  const { core } = await load(`content/i18n/${lang}/core.ts`);
  const { news: newsPart } = await load(`content/i18n/${lang}/news.ts`);
  const errors = [], missing = [];
  let total = 0;

  const compare = (b, o, path) => {
    if (o === undefined) { countMissing(b, path); return; }
    if (typeof b === 'string' && !/\p{L}/u.test(b)) return; // numbers like '3 266' need no translation
    if (typeof b === 'string') { total++; if (typeof o !== 'string') errors.push(`${path}: expected text`); else if (!o.trim()) missing.push(path); return; }
    if (Array.isArray(b)) {
      if (!Array.isArray(o)) { errors.push(`${path}: expected a list`); return; }
      if (o.length !== b.length) errors.push(`${path}: ${o.length} items, the original has ${b.length}`);
      b.forEach((x, i) => compare(x, o[i], `${path}[${i}]`));
      return;
    }
    if (b && typeof b === 'object') {
      if (!o || typeof o !== 'object' || Array.isArray(o)) { errors.push(`${path}: expected an object`); return; }
      for (const k of Object.keys(o)) if (!(k in b)) errors.push(`${path}.${k}: not in the original`);
      for (const [k, v] of Object.entries(b)) { if (skip(k, path)) continue; compare(v, o[k], `${path}.${k}`); }
    }
  };
  const countMissing = (b, path) => {
    if (typeof b === 'string') { if (/\p{L}/u.test(b)) { total++; missing.push(path); } }
    else if (Array.isArray(b)) b.forEach((x, i) => countMissing(x, `${path}[${i}]`));
    else if (b && typeof b === 'object') for (const [k, v] of Object.entries(b)) if (!skip(k, path)) countMissing(v, `${path}.${k}`);
  };

  for (const part of [core, newsPart]) for (const k of Object.keys(part)) if (k !== 'media' && !(k in base)) errors.push(`${k}: unknown section`);
  const overlay = { ...core, ...newsPart, media: { ...core.media, ...newsPart.media } };
  for (const [section, b] of Object.entries(base)) {
    const o = overlay[section];
    if (slugSections.has(section)) {
      for (const slug of Object.keys(o ?? {})) if (!(slug in b)) errors.push(`${section}.${slug}: no such slug`);
      for (const [slug, item] of Object.entries(b)) compare(stripMedia(item), o?.[slug] === undefined ? undefined : stripMedia(o[slug]), `${section}.${slug}`);
    } else compare(section === 'site' ? stripMedia(b) : b, o, section);
  }
  // images: alt (and context) by src
  for (const src of Object.keys(overlay.media ?? {})) if (!srcs.has(src)) errors.push(`media["${src}"]: no image with this src`);
  for (const src of srcs) {
    const img = imageAlt(src), o = overlay.media?.[src];
    total++; if (!o?.alt) missing.push(`media["${src}"].alt`);
    if (img?.context) { total++; if (!o?.context) missing.push(`media["${src}"].context`); }
  }

  console.log(`${lang}: ${total - missing.length}/${total} text fields translated, ${errors.length} errors`);
  for (const e of errors) console.log(`  ERROR ${e}`);
  if (list) for (const m of missing) console.log(`  missing ${m}`);
  if (errors.length) failed = true;
}
process.exit(failed ? 1 : 0);

/** Images are checked by src (media map), not inside each item. */
function stripMedia(v) {
  if (Array.isArray(v)) return v.filter((x) => !(x && typeof x === 'object' && typeof x.src === 'string' && typeof x.alt === 'string')).map(stripMedia);
  if (v && typeof v === 'object') return Object.fromEntries(Object.entries(v).filter(([, x]) => !(x && typeof x === 'object' && !Array.isArray(x) && typeof x.src === 'string' && typeof x.alt === 'string') && !(Array.isArray(x) && x.length && x.every((y) => y && typeof y.src === 'string' && typeof y.alt === 'string'))).map(([k, x]) => [k, stripMedia(x)]));
  return v;
}
