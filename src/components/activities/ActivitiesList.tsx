import Image from 'next/image';
import Link from '@/i18n/link';
import { ArrowRight, Check } from 'lucide-react';
import type { Activity } from '@/content/types';
import { StableT } from '@/components/ui/StableT';
import { getT } from '@/i18n/server';

/**
 * The fuller list on /fealiyyetimiz: photo, summary and what each area offers.
 * The home page shows only titles and one line (ActivitiesTeaser); the full text lives on /fealiyyetimiz/[slug].
 */
export function ActivitiesList({ activities }: { activities: Activity[] }) {
  const t = getT();
  return (
    <ul className="space-y-16 md:space-y-24">
      {activities.map((a, i) => (
        <li key={a.slug} className="grid-12 items-center gap-y-8">
          <Link
            href={`/fealiyyetimiz/${a.slug}`}
            tabIndex={-1}
            aria-hidden
            className={`kd-photo group relative col-span-4 block aspect-[4/3] overflow-hidden rounded-lg bg-ice md:col-span-4 lg:col-span-6 ${i % 2 ? 'lg:order-2 lg:col-start-7' : ''}`}
          >
            <Image
              src={a.cover.src}
              alt=""
              fill
              loading="lazy"
              sizes="(min-width: 1080px) 640px, (min-width: 768px) 50vw, 100vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              style={{ objectPosition: a.cover.focus }}
            />
          </Link>
          <div className={`col-span-4 md:col-span-4 lg:col-span-5 ${i % 2 ? 'lg:order-1' : 'lg:col-start-8'}`}>
            <h2 className="font-display text-h2 font-bold tracking-display text-navy">
              <Link href={`/fealiyyetimiz/${a.slug}`} className="hover:text-ocean">{a.title}</Link>
            </h2>
            <p className="mt-4 max-w-[46ch] text-lead text-ink-soft">{a.summary}</p>
            <ul className="mt-6 space-y-3">
              {a.offers.slice(0, 3).map((o) => (
                <li key={o} className="flex gap-3 text-body-sm text-ink">
                  <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-pill bg-sky text-ocean"><Check size={12} aria-hidden /></span>
                  {o}
                </li>
              ))}
            </ul>
            <Link href={`/fealiyyetimiz/${a.slug}`} className="btn btn-secondary mt-8 px-6">
              <StableT k="common.readMore" />
              <span className="sr-only">: {a.title}</span>
              <ArrowRight size={18} aria-hidden className="btn-icon" />
            </Link>
          </div>
        </li>
      ))}
    </ul>
  );
}
