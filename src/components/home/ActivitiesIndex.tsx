import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import type { Activity } from '@/content/types';

/**
 * An index, not a card grid: title, one line, an arrow. No photo follows the cursor
 * (it pulled the eye away from the text); on phones each row carries its photo.
 */
export function ActivitiesIndex({ activities, headingLevel = 3 }: { activities: Activity[]; headingLevel?: 2 | 3 }) {
  const H = headingLevel === 2 ? 'h2' : 'h3';

  return (
    <ul className="border-t border-ink/15">
      {activities.map((a) => (
        <li key={a.slug} className="group border-b border-ink/15">
          <Link
            href={`/fealiyyetimiz/${a.slug}`}
            className="grid grid-cols-[1fr_auto] items-center gap-x-6 gap-y-3 py-6 md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)_auto] md:py-7"
          >
            <H className="font-display text-[clamp(1.5rem,1.15rem+1.4vw,2.375rem)] font-bold leading-[1.1] tracking-tightish text-navy transition-colors duration-300 group-hover:text-ocean">
              {a.title}
            </H>
            <p className="col-span-2 row-start-2 max-w-[46ch] text-body text-ink-soft md:col-span-1 md:row-start-auto">{a.summary}</p>
            <span
              className="col-start-2 row-start-1 grid h-11 w-11 place-items-center rounded-pill border border-ink/20 text-ocean transition-[background-color,border-color,color] duration-300 group-hover:border-ocean group-hover:bg-ocean group-hover:text-white md:col-start-auto md:row-start-auto"
              aria-hidden
            >
              <ArrowUpRight size={20} />
            </span>
            <span className="relative col-span-2 row-start-3 mt-1 block aspect-[16/9] overflow-hidden sm:aspect-[21/9] rounded-lg bg-ice md:hidden">
              <Image src={a.cover.src} alt="" fill loading="lazy" sizes="100vw" className="object-cover" style={{ objectPosition: a.cover.focus }} />
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
