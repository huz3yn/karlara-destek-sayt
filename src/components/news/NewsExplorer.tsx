'use client';

import { useMemo, useState } from 'react';
import { AnimatePresence, LayoutGroup, motion } from 'motion/react';
import type { NewsCategory, NewsItem } from '@/content/types';
import { NewsCard } from '@/components/ui/NewsCard';
import { cx } from '@/lib/format';
import { useLocale, useT, useVariants } from '@/i18n/client';
import { Stable } from '@/components/ui/Stable';
import { plural } from '@/i18n';

type Props = { items: NewsItem[] };

/** Category filter with animated reflow. Buttons use aria-pressed; the result count is announced. */
export function NewsExplorer({ items }: Props) {
  const t = useT();
  const variants = useVariants();
  const locale = useLocale();
  const categories = t.news.categories;
  const [active, setActive] = useState<NewsCategory | 'all'>('all');
  const counts = useMemo(() => {
    const c: Partial<Record<NewsCategory, number>> = {};
    items.forEach((n) => (c[n.category] = (c[n.category] ?? 0) + 1));
    return c;
  }, [items]);
  const list = active === 'all' ? items : items.filter((n) => n.category === active);
  const options: [NewsCategory | 'all', string, number][] = [
    ['all', t.news.all, items.length],
    ...(Object.keys(categories) as NewsCategory[]).filter((k) => counts[k]).map((k) => [k, categories[k], counts[k]!] as [NewsCategory, string, number]),
  ];

  return (
    <div>
      <div role="group" aria-label={t.news.filterLabel} className="no-scrollbar -mx-[var(--gutter)] flex gap-2 overflow-x-auto px-[var(--gutter)] pb-2 md:mx-0 md:flex-wrap md:px-0">
        <LayoutGroup id="news-filter">
          {options.map(([key, label, count]) => {
            const on = active === key;
            return (
              <button
                key={key}
                type="button"
                aria-pressed={on}
                onClick={() => setActive(key)}
                className={cx(
                  'relative inline-flex min-h-[48px] shrink-0 items-center gap-2 rounded-pill border px-5 text-body-sm font-semibold transition-colors duration-300',
                  on ? 'border-ocean text-white' : 'border-line-strong text-ink-soft hover:border-ocean hover:text-ink',
                )}
              >
                {on && <motion.span layoutId="news-filter-pill" className="absolute inset-0 -z-0 rounded-pill bg-ocean" transition={{ type: 'spring', stiffness: 400, damping: 34 }} />}
                {/* Keeps the width of its longest translation, so the row does not reflow between languages */}
                <span className="relative"><Stable text={label} variants={variants[key === 'all' ? 'news.all' : `news.categories.${key}`]} /></span>
                <span className={cx('relative rounded-pill px-2 text-[0.75rem]', on ? 'bg-white/20' : 'bg-ice text-ocean')}>{count}</span>
              </button>
            );
          })}
        </LayoutGroup>
      </div>
      <p className="sr-only" aria-live="polite">{plural(locale, list.length, t.news.shown)}</p>

      <motion.ul layout className="mt-12 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {list.map((item) => (
            <motion.li
              key={item.slug}
              layout
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            >
              <NewsCard item={item} headingLevel={3} />
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>
    </div>
  );
}
