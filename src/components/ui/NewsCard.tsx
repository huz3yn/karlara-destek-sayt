'use client';

import Link from '@/i18n/link';
import type { NewsItem } from '@/content/types';
import { NewsCover } from './NewsCover';
import { formatNewsDate } from '@/lib/format';
import { cx } from '@/lib/format';
import { useLocale, useT } from '@/i18n/client';

/** size "row": stacked on phones, a small photo beside the text from 600px. */
export function NewsCard({ item, size = 'md', headingLevel = 3 }: { item: NewsItem; size?: 'lg' | 'md' | 'sm' | 'row'; headingLevel?: 2 | 3 }) {
  const t = useT();
  const locale = useLocale();
  const H = headingLevel === 2 ? 'h2' : 'h3';
  const category = t.news.categories[item.category];
  const date = item.date ? <time dateTime={item.date}>{formatNewsDate(item.date, locale, t.common.dateUnknown)}</time> : <span>{t.common.dateUnknown}</span>;
  if (size === 'row') {
    return (
      <article className="kd-news group relative flex flex-col sm:grid sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] sm:items-start sm:gap-5">
        <NewsCover item={item} sizes="(min-width: 1080px) 190px, (min-width: 600px) 40vw, 100vw" className="aspect-[4/3] rounded-md" />
        <div className="mt-4 sm:mt-0">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-body-sm text-ink-mute">
            <span className="rounded-pill bg-ice px-3 py-0.5 font-medium text-ocean">{category}</span>
            {date}
          </div>
          <H className="mt-2 text-balance text-h4">
            <Link href={`/xeberler/${item.slug}`} className="after:absolute after:inset-0 after:content-['']">
              <span className="draw-line pb-0.5">{item.title}</span>
            </Link>
          </H>
        </div>
      </article>
    );
  }
  return (
    <article className="kd-news group relative flex h-full flex-col">
      <NewsCover
        item={item}
        sizes={size === 'lg' ? '(min-width: 1080px) 58vw, 100vw' : '(min-width: 1080px) 30vw, (min-width: 600px) 50vw, 100vw'}
        className={cx('rounded-lg', size === 'lg' ? 'aspect-[16/10]' : 'aspect-[4/3]')}
      />
      <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 text-body-sm text-ink-mute">
        <span className="rounded-pill bg-ice px-3 py-1 font-medium text-ocean">{category}</span>
        {date}
      </div>
      <H className={cx('mt-3 text-balance', size === 'lg' ? 'text-h3' : 'text-h4')}>
        <Link href={`/xeberler/${item.slug}`} className="after:absolute after:inset-0 after:content-['']">
          <span className="draw-line pb-0.5">{item.title}</span>
        </Link>
      </H>
      {size !== 'sm' && <p className="mt-3 max-w-[60ch] text-body-sm text-ink-soft">{item.excerpt}</p>}
    </article>
  );
}
