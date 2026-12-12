import Image from 'next/image';
import type { NewsItem } from '@/content/types';
import { gesturePaths, type GestureName } from '@/components/motion/gestures';
import { cx } from '@/lib/format';

const byCategory: Record<NewsItem['category'], { g: GestureName; bg: string; fg: string }> = {
  layihe: { g: 'sweep', bg: 'bg-petrol', fg: 'text-aqua' },
  tedbir: { g: 'greet', bg: 'bg-aqua', fg: 'text-petrol' },
  media: { g: 'converse', bg: 'bg-petrol-900', fg: 'text-amber' },
  emekdasliq: { g: 'converse', bg: 'bg-mint', fg: 'text-petrol' },
  taninma: { g: 'flow', bg: 'bg-navy', fg: 'text-amber' },
};

/**
 * Photo when the article has one; otherwise a drawn cover in the brand colours,
 * so archive items without pictures never look broken or borrow unrelated photos.
 */
export function NewsCover({ item, sizes, className, priority }: { item: NewsItem; sizes: string; className?: string; priority?: boolean }) {
  // Very small source photos (under 500 px) would blur in a card: use the drawn cover there.
  if (item.cover && item.cover.width >= 500) {
    return (
      <div className={cx('img-zoom relative overflow-hidden bg-mint', className)}>
        <Image
          src={item.cover.src}
          alt={item.cover.alt}
          fill
          sizes={sizes}
          priority={priority}
          className="object-cover"
          style={{ objectPosition: item.cover.focus }}
        />
      </div>
    );
  }
  const look = byCategory[item.category];
  const year = item.date.slice(0, 4);
  return (
    <div className={cx('img-zoom relative overflow-hidden', look.bg, className)} aria-hidden>
      <svg viewBox="0 0 400 200" preserveAspectRatio="xMidYMid slice" className={cx('absolute inset-0 h-full w-full transition-transform duration-1000 ease-out', look.fg)}>
        <path d={gesturePaths[look.g]} fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
      </svg>
      <span className={cx('absolute bottom-4 left-5 font-display text-[clamp(2.5rem,6vw,4.5rem)] leading-none opacity-90', look.fg)}>{year}</span>
    </div>
  );
}
