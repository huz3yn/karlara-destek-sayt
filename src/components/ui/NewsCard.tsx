import Link from 'next/link';
import type { NewsItem } from '@/content/types';
import { NewsCover } from './NewsCover';
import { formatNewsDate } from '@/lib/format';
import { newsCategories } from '@/content/news';
import { cx } from '@/lib/format';

export function NewsCard({ item, size = 'md', headingLevel = 3 }: { item: NewsItem; size?: 'lg' | 'md' | 'sm'; headingLevel?: 2 | 3 }) {
  const H = headingLevel === 2 ? 'h2' : 'h3';
  return (
    <article className="group relative flex h-full flex-col">
      <NewsCover
        item={item}
        sizes={size === 'lg' ? '(min-width: 1080px) 58vw, 100vw' : '(min-width: 1080px) 30vw, (min-width: 600px) 50vw, 100vw'}
        className={cx('rounded-lg', size === 'lg' ? 'aspect-[16/10]' : 'aspect-[4/3]')}
      />
      <div className="mt-5 flex items-center gap-3 text-body-sm text-ink-mute">
        <span className="rounded-pill bg-mint px-3 py-1 font-medium text-petrol">{newsCategories[item.category]}</span>
        {item.date ? <time dateTime={item.date}>{formatNewsDate(item.date)}</time> : <span>{formatNewsDate('')}</span>}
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
