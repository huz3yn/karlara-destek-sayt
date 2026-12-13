import Image from 'next/image';
import type { NewsItem } from '@/content/types';
import { gesturePaths, type GestureName } from '@/components/motion/gestures';
import { cx } from '@/lib/format';

const byCategory: Record<NewsItem['category'], { g: GestureName; bg: string; fg: string }> = {
  layihe: { g: 'sweep', bg: 'bg-ocean-grad', fg: 'text-sky' },
  tedbir: { g: 'greet', bg: 'bg-ice', fg: 'text-ocean' },
  media: { g: 'converse', bg: 'bg-navy', fg: 'text-sky' },
  emekdasliq: { g: 'converse', bg: 'bg-ice-grad', fg: 'text-ocean' },
  taninma: { g: 'flow', bg: 'bg-deep', fg: 'text-sky' },
};

/**
 * Photo when the article has one; otherwise a drawn cover in the brand colours,
 * so archive items without pictures never look broken or borrow unrelated photos.
 */
export function NewsCover({ item, sizes, className, priority }: { item: NewsItem; sizes: string; className?: string; priority?: boolean }) {
  // Very small source photos (under 500 px) would blur in a card: use the drawn cover there.
  if (item.cover && item.cover.width >= 500) {
    return (
      <div className={cx('img-zoom relative overflow-hidden bg-ice', className)}>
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
    // Drawn covers are shorter on phones (below 600px): they carry no photo, so they should not fill the screen.
    <div className={cx('img-zoom relative overflow-hidden [container-type:inline-size] max-sm:!aspect-[5/2]', look.bg, className)} aria-hidden>
      <svg viewBox="0 0 400 200" preserveAspectRatio="xMidYMid slice" className={cx('absolute inset-0 h-full w-full transition-transform duration-1000 ease-out', look.fg)}>
        <path d={gesturePaths[look.g]} fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
      </svg>
      <span className={cx('absolute bottom-4 left-5 font-display font-semibold text-[clamp(1.5rem,16cqw,3.5rem)] leading-none opacity-90', look.fg)}>{year}</span>
    </div>
  );
}
