import Link from '@/i18n/link';
import { CalendarDays, MapPin } from 'lucide-react';
import type { EventItem } from '@/content/types';
import { formatDate } from '@/lib/format';
import { getLocale, getT } from '@/i18n/server';

/**
 * Home-page band for events that have not happened yet.
 * Renders nothing when the list is empty, so the page never shows an empty "no events" box.
 */
export function UpcomingEvents({ events }: { events: EventItem[] }) {
  if (events.length === 0) return null;
  const t = getT();
  return (
    <section aria-labelledby="events-title" className="section bg-ice">
      <div className="wrap grid-12 gap-y-10">
        <div className="col-span-4 md:col-span-8 lg:col-span-4">
          <h2 id="events-title" className="text-h2 tracking-display">{t.events.title}</h2>
          <p className="mt-5 max-w-[40ch] text-body text-ink-soft">{t.events.lead}</p>
        </div>
        <ul className="col-span-4 divide-y divide-line border-y border-line md:col-span-8 lg:col-span-7 lg:col-start-6">
          {events.map((e) => (
            <li key={e.slug} className="grid gap-4 py-7 md:grid-cols-[10rem_1fr]">
              <p className="font-display text-h3 font-semibold text-ocean">
                <time dateTime={e.date}>{formatDate(e.date, getLocale())}</time>
              </p>
              <div>
                <h3 className="font-display text-h4 font-semibold">{e.title}</h3>
                <p className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-body-sm text-ink-mute">
                  <span className="inline-flex items-center gap-1.5"><MapPin size={15} aria-hidden /> {e.place}</span>
                  <span className="inline-flex items-center gap-1.5"><CalendarDays size={15} aria-hidden /> {t.events.organizer}: {e.organizer}</span>
                </p>
                <p className="mt-3 max-w-[60ch] text-body-sm text-ink-soft">{e.text}</p>
                {e.newsSlug && (
                  <Link href={`/xeberler/${e.newsSlug}`} className="link mt-3 inline-flex min-h-[40px] items-center text-body-sm font-semibold">
                    {t.events.details}
                  </Link>
                )}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
