import { ArrowUpRight, Search } from 'lucide-react';
import { alphabet } from '@/content/sign-language';
import { StableT } from '@/components/ui/StableT';
import { getT } from '@/i18n/server';
import type { getJestdiliLinks } from '@/lib/content';

type Links = Awaited<ReturnType<typeof getJestdiliLinks>>;

/**
 * A small window onto the Jestdili.az dictionary, built from this site's own parts (no screenshot, no sign images).
 * Every item is a real link into jestdili.az: search, the three sections, the topic categories, the alphabet.
 * The letters are plain type: the handshapes themselves are only shown on jestdili.az.
 */
export function JestdiliPreview({ links }: { links: Links }) {
  const t = getT();
  const ext = { target: '_blank', rel: 'noopener noreferrer' } as const;
  const nw = <span className="sr-only">{t.common.newWindow}</span>;
  const tabs = [
    { href: links.dictionary, k: 'home.dictAll' as const },
    { href: links.alphabet, k: 'home.dictAlphabet' as const },
    { href: links.compare, k: 'home.dictCompare' as const },
  ];
  return (
    <div role="group" aria-label={t.home.dictPanel} className="kd-window overflow-hidden rounded-lg bg-surface text-ink shadow-lift ring-1 ring-white/10">
      {/* Window bar: says where these links go */}
      <div aria-hidden className="flex items-center gap-3 border-b border-line bg-cloud px-4 py-3">
        <span className="flex gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-line-strong" />
          <span className="h-2.5 w-2.5 rounded-full bg-line-strong" />
          <span className="h-2.5 w-2.5 rounded-full bg-line-strong" />
        </span>
        <span className="flex-1 truncate rounded-pill bg-surface px-3 py-1 text-body-sm text-ink-mute">jestdili.az/az/lugat</span>
      </div>

      <div className="space-y-5 p-5 md:p-6">
        <a href={links.dictionary} {...ext} className="group flex min-h-[48px] items-center gap-3 rounded-md border border-line-strong bg-surface px-4 text-body text-ink-mute transition-colors hover:border-ocean hover:text-ink">
          <Search size={18} aria-hidden className="shrink-0 text-ocean" />
          <span className="flex-1"><StableT k="home.dictSearch" align="start" /></span>
          <ArrowUpRight size={18} aria-hidden className="shrink-0 text-ocean" />
          {nw}
        </a>

        <ul className="flex flex-wrap gap-x-5 gap-y-1 border-b border-line text-body-sm font-semibold">
          {tabs.map((tab, i) => (
            <li key={tab.href}>
              <a href={tab.href} {...ext} className={`-mb-px inline-flex min-h-[40px] items-center border-b-2 transition-colors ${i === 0 ? 'border-ocean text-ocean' : 'border-transparent text-ink-soft hover:text-ocean'}`}>
                <StableT k={tab.k} align="start" />
                {nw}
              </a>
            </li>
          ))}
        </ul>

        <div>
          <p className="text-body-sm text-ink-mute">{t.home.dictTopics}</p>
          <ul className="mt-3 flex flex-wrap gap-2">
            {/* Phones: 4 topics, so the panel stays short; the full list is one tap away on jestdili.az */}
            {links.categories.map((c, i) => (
              <li key={c.href} className={i >= 4 ? 'hidden sm:block' : undefined}>
                <a href={c.href} {...ext} className="kd-chip inline-flex min-h-[36px] items-center rounded-pill bg-ice px-3 text-body-sm text-navy transition-colors hover:bg-sky/60">
                  {c.label}
                  {nw}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <a href={links.alphabet} {...ext} translate="no" aria-label={`${t.home.dictLetters} ${t.common.newWindow}`} className="hidden grid-cols-[repeat(16,minmax(0,1fr))] gap-1 rounded-md transition-opacity hover:opacity-80 sm:grid">
          {alphabet.map((l) => (
            <span key={l} aria-hidden className="grid aspect-square place-items-center rounded-sm bg-cloud font-display text-[0.8rem] ring-1 ring-inset ring-line font-semibold text-navy">{l}</span>
          ))}
        </a>
      </div>
    </div>
  );
}
