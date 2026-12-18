import { ArrowRight, CalendarDays, CalendarX, Clock, Hourglass, MapPin, MessageCircle, Wallet } from 'lucide-react';
import Link from '@/i18n/link';
import type { Course } from '@/content/types';
import { formatDate } from '@/lib/format';
import { fill } from '@/i18n';
import { getLocale, getT } from '@/i18n/server';
import { courseStatus, waLink } from './courseStatus';

/**
 * "Open groups" on the sign language activity page: one card per course group with everything a hearing
 * learner needs to decide, a registration button and a WhatsApp question with the course name filled in.
 */
export function CoursesSection({ courses }: { courses: Course[] }) {
  const t = getT();
  const locale = getLocale();
  const list = courses.filter((c) => courseStatus(c) !== 'closed');
  if (!list.length) return null;
  return (
    <section id="qruplar" aria-labelledby="courses-title" className="section">
      <div className="wrap">
        <div className="max-w-[46rem]">
          <p className="eyebrow">{t.courses.sectionEyebrow}</p>
          <h2 id="courses-title" className="mt-5 text-h2 tracking-display text-navy">{t.courses.sectionTitle}</h2>
          <p className="mt-5 text-lead text-ink-soft">{t.courses.sectionLead}</p>
        </div>

        <ul className="mt-12 grid gap-6 lg:grid-cols-2">
          {list.map((c) => {
            const status = courseStatus(c);
            const taken = c.seatsTotal - c.seatsLeft;
            const facts = [
              { icon: CalendarDays, label: t.courses.start, value: formatDate(c.start, locale) },
              { icon: Clock, label: t.courses.schedule, value: c.schedule },
              { icon: Hourglass, label: t.courses.duration, value: c.duration },
              { icon: MapPin, label: t.courses.place, value: c.place },
              { icon: Wallet, label: t.courses.price, value: c.price },
              { icon: CalendarX, label: t.courses.deadline, value: formatDate(c.deadline, locale) },
            ];
            return (
              <li key={c.slug} className="kd-panel flex flex-col rounded-xl p-6 md:p-8">
                <div className="flex flex-wrap items-center gap-2 text-body-sm font-semibold">
                  <span className={`kd-course-badge kd-course-badge--${status}`}>
                    <span aria-hidden className="kd-course-dot" />
                    {t.courses[status]}
                  </span>
                  <span className="kd-chip rounded-pill bg-ice px-3 py-1 text-navy">{t.courses.levels[c.level]}</span>
                  <span className="kd-chip rounded-pill bg-ice px-3 py-1 text-navy">{t.courses.formats[c.format]}</span>
                </div>
                <h3 className="mt-5 font-display text-h3 font-semibold text-navy">{c.title}</h3>
                <p className="mt-3 text-body text-ink-soft">{c.summary}</p>

                <dl className="mt-6 grid grid-cols-1 gap-x-6 gap-y-4 border-t border-line pt-6 sm:grid-cols-2">
                  {facts.map((f) => (
                    <div key={f.label} className="flex gap-3">
                      <f.icon size={20} aria-hidden className="mt-0.5 shrink-0 text-ocean" />
                      <div>
                        <dt className="text-body-sm text-ink-mute">{f.label}</dt>
                        <dd className="font-medium text-navy">{f.value}</dd>
                      </div>
                    </div>
                  ))}
                </dl>

                <div className="mt-6">
                  <div className="flex items-baseline justify-between text-body-sm">
                    <span className="text-ink-mute">{t.courses.seats}</span>
                    <span className="font-semibold text-navy">{fill(t.courses.seatsLeft, { left: c.seatsLeft, total: c.seatsTotal })}</span>
                  </div>
                  <div className="kd-course-seats mt-2" role="img" aria-label={fill(t.courses.seatsLeft, { left: c.seatsLeft, total: c.seatsTotal })}>
                    <span style={{ transform: `scaleX(${(taken / c.seatsTotal).toFixed(3)})` }} />
                  </div>
                </div>

                <div className="mt-6">
                  <h4 className="text-body-sm font-semibold text-navy">{t.courses.learn}</h4>
                  <ul className="mt-3 space-y-2 text-body text-ink-soft">
                    {c.learn.map((l) => (
                      <li key={l} className="flex gap-3"><span aria-hidden className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-ocean" />{l}</li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 flex flex-col gap-3 pt-2 sm:flex-row sm:flex-wrap md:mt-auto">
                  <Link href={`/qosul?forma=istirak&kurs=${c.slug}`} className="btn btn-primary px-6">
                    {t.courses.register}
                    <ArrowRight size={18} aria-hidden className="btn-icon" />
                  </Link>
                  <a href={waLink(c, fill(t.courses.waText, { course: c.title }))} target="_blank" rel="noopener noreferrer" className="btn btn-secondary px-6">
                    <MessageCircle size={18} aria-hidden />
                    {t.courses.whatsapp}
                    <span className="sr-only">{t.common.newWindow}</span>
                  </a>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
