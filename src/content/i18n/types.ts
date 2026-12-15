import type { Activity, ContactChannel, EventItem, FaqItem, Milestone, NewsItem, PartnerOrg, Person, Platform, Project } from '@/content/types';
import type { site as baseSite } from '@/content/site';
import type { orgHistoryIntro as baseIntro } from '@/content/history';

/** Any part of T may be given; arrays are matched element by element (index). */
export type DeepPartial<T> = T extends string | number | boolean | null | undefined
  ? T
  : T extends readonly (infer U)[]
    ? readonly (DeepPartial<U> | undefined)[]
    : { [K in keyof T]?: DeepPartial<T[K]> };

/** Widens literal types (the site object is `as const`) so translations can hold other strings. */
type Widen<T> = T extends string ? string : T extends readonly (infer U)[] ? Widen<U>[] : T extends object ? { -readonly [K in keyof T]: Widen<T[K]> } : T;

/**
 * The text of one language laid over the Azerbaijani content. Only text goes here: slugs, dates,
 * links, images and sources stay in the Azerbaijani files. Lists are keyed by slug; lists without
 * a slug (team, history, FAQ, contact channels) by position. Media alt and context are keyed by src.
 * Anything missing shows the Azerbaijani original.
 */
export type ContentOverlay = {
  site?: DeepPartial<Widen<typeof baseSite>>;
  team?: DeepPartial<Person[]>;
  contactChannels?: DeepPartial<ContactChannel[]>;
  activities?: Record<string, DeepPartial<Activity>>;
  projects?: Record<string, DeepPartial<Project>>;
  news?: Record<string, DeepPartial<NewsItem>>;
  events?: Record<string, DeepPartial<EventItem>>;
  partners?: Record<string, DeepPartial<PartnerOrg>>;
  platforms?: Record<string, DeepPartial<Platform>>;
  history?: DeepPartial<Milestone[]>;
  historyIntro?: DeepPartial<Widen<typeof baseIntro>>;
  involvementFaq?: DeepPartial<FaqItem[]>;
  /** Jestdili.az dictionary topic names (content/sign-language.ts jestdiliLinks.categories), by position */
  jestdiliCategories?: DeepPartial<{ label: string }[]>;
  media?: Record<string, { alt?: string; context?: string }>;
};
