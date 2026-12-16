import Link from '@/i18n/link';
import { ArrowUpRight } from 'lucide-react';
import type { Activity } from '@/content/types';

/**
 * Home-page teaser for the four areas: a compact row of tiles, title and one line each.
 * Deliberately lighter than ActivitiesList on /fealiyyetimiz, which carries the fuller list.
 */
export function ActivitiesTeaser({ activities }: { activities: Activity[] }) {
  return (
    <ul className="kd-tiles grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
      {activities.map((a) => (
        <li key={a.slug} className="bg-surface">
          <Link
            href={`/fealiyyetimiz/${a.slug}`}
            className="kd-tile group flex h-full flex-col gap-4 p-6 transition-colors duration-300 hover:bg-ice md:p-7"
          >
            <div className="flex items-start justify-between gap-4">
              <h3 className="font-display text-h4 font-bold leading-tight text-navy transition-colors duration-300 group-hover:text-ocean">
                {a.title}
              </h3>
              <span
                aria-hidden
                className="grid h-9 w-9 shrink-0 place-items-center rounded-pill border border-ink/15 text-ocean transition-[background-color,border-color,color] duration-300 group-hover:border-ocean group-hover:bg-ocean group-hover:text-white"
              >
                <ArrowUpRight size={18} />
              </span>
            </div>
            <p className="text-body-sm text-ink-soft">{a.summary}</p>
          </Link>
        </li>
      ))}
    </ul>
  );
}
