import type { Metadata } from 'next';
import Image from 'next/image';
import { ArrowRight, CalendarDays, Check, Clock, MapPin, MessageCircle } from 'lucide-react';
import Link from '@/i18n/link';
import { Accordion } from '@/components/ui/Accordion';
import { PrintField } from '@/components/motion/PrintField';
import { CoursesSection } from '@/components/courses/CoursesSection';
import { Countdown } from '@/components/courses/Countdown';
import { courseStatus, waLink } from '@/components/courses/courseStatus';
import { getContactChannels, getMedia, getOpenCourses } from '@/lib/content';
import { formatDate } from '@/lib/format';
import { pageMetadata } from '@/lib/seo';
import { fill } from '@/i18n';
import { getT, resolveLocale, type LocaleParams } from '@/i18n/server';

/**
 * Lessons page: one goal (registration); the home page floating card and Instagram ads lead here. Groups are
 * entered in the admin panel (Kurslar); with none open, an empty state invites a question. No testimonials until real ones
 * are supplied. The closing call to action comes before the FAQ (user, 2026-12-18).
 */
export async function generateMetadata({ params }: LocaleParams): Promise<Metadata> {
  await resolveLocale(params);
  const t = getT();
  return pageMetadata({ title: t.courses.lp.metaTitle, description: t.courses.lp.metaDescription, path: '/dersler' });
}

export default async function CoursesLanding({ params }: LocaleParams) {
  const locale = await resolveLocale(params);
  const t = getT();
  const lp = t.courses.lp;
  const { NM } = await getMedia(locale);
  const open = await getOpenCourses(locale);
  const next = open[0];
  const photo = NM.rusEviSign;
  const register = next ? `/qosul?forma=istirak&kurs=${next.slug}` : '/qosul?forma=istirak';
  // Without an open group, WhatsApp still works: the site's number with a general question
  const siteWa = (await getContactChannels(locale)).find((c) => c.kind === 'whatsapp')?.href;
  const wa = next ? waLink(next, fill(t.courses.waText, { course: next.title })) : siteWa ? `${siteWa}?text=${encodeURIComponent(lp.waGeneral)}` : '';
  const mainLabel = next ? lp.reserve : t.activities.nextInterest;

  return (
    <>
      <section data-tone="dark" className="ground-deep relative isolate overflow-hidden">
        <PrintField variant="hero" className="absolute inset-0 -z-10 opacity-50" delay={0.2} />
        <div className="wrap grid-12 items-center gap-y-10 pb-16 pt-[calc(var(--header-h)+2.5rem)] lg:min-h-[92svh] lg:pb-20">
          <div className="col-span-4 md:col-span-8 lg:col-span-6">
            {next && (
              <p className="kd-notice !pr-4">
                <span className="kd-notice__tag"><span aria-hidden className="kd-course-dot" />{t.courses.newGroup}</span>
                <span className="kd-notice__text">{fill(lp.nextGroup, { date: formatDate(next.start, locale) })}</span>
              </p>
            )}
            <h1 className="mt-7 max-w-[14ch] font-display text-[clamp(2.375rem,1.5rem+3.2vw,4.25rem)] font-extrabold leading-[1.02] tracking-display text-white">{lp.title}</h1>
            <p className="mt-6 max-w-[46ch] text-lead text-white/80">{lp.lead}</p>
            {next && (
              <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-body-sm text-white/85">
                <li className="inline-flex items-center gap-2"><CalendarDays size={18} aria-hidden className="text-sky" />{next.duration}</li>
                <li className="inline-flex items-center gap-2"><Clock size={18} aria-hidden className="text-sky" />{next.schedule}</li>
                <li className="inline-flex items-center gap-2"><MapPin size={18} aria-hidden className="text-sky" />{next.place}</li>
              </ul>
            )}
            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <Link href={register} className="btn btn-light w-full px-7 sm:w-auto">
                {mainLabel}
                <ArrowRight size={18} aria-hidden className="btn-icon" />
              </Link>
              {wa && (
                <a href={wa} target="_blank" rel="noopener noreferrer" className="btn btn-ghost-light w-full px-7 sm:w-auto">
                  <MessageCircle size={18} aria-hidden />
                  {t.courses.whatsapp}
                  <span className="sr-only">{t.common.newWindow}</span>
                </a>
              )}
              {next && (
                <p className="text-center font-display text-h4 font-semibold text-white sm:ml-2 sm:text-left">
                  <span className="sr-only">{t.courses.price}: </span>
                  {next.price}
                </p>
              )}
            </div>
            {next && (
              <div className="mt-9 space-y-4 border-t border-white/15 pt-6">
                <Countdown until={next.deadline} fallback={<p className="text-body-sm font-medium text-white/85">{fill(lp.deadlineLine, { date: formatDate(next.deadline, locale) })}</p>} />
                <div className="max-w-sm">
                  <div className="kd-course-seats kd-course-seats--dark" role="img" aria-label={fill(t.courses.seatsLeft, { left: next.seatsLeft, total: next.seatsTotal })}>
                    <span style={{ transform: `scaleX(${((next.seatsTotal - next.seatsLeft) / next.seatsTotal).toFixed(3)})` }} />
                  </div>
                  <p className="mt-2 text-body-sm font-medium text-white/80">{fill(t.courses.seatsLeft, { left: next.seatsLeft, total: next.seatsTotal })}</p>
                </div>
              </div>
            )}
          </div>
          <figure className="kd-photo relative col-span-4 aspect-[4/3] overflow-hidden rounded-xl sm:aspect-[16/9] md:col-span-8 lg:col-span-6 lg:aspect-[5/6]">
            <Image src={photo.src} alt={photo.alt} fill priority sizes="(min-width: 1080px) 600px, 100vw" className="object-cover" style={{ objectPosition: photo.focus }} />
          </figure>
        </div>
      </section>

      {/* DRAFT awaiting the user's approval (2026-12-18): outcomes come from the group's own "what you will learn" list */}
      {next && next.learn.length > 0 && (
        <section aria-labelledby="outcome-title" className="section">
          <div className="wrap grid-12 gap-y-8">
            <div className="col-span-4 md:col-span-8 lg:col-span-4">
              <h2 id="outcome-title" className="text-h2 tracking-display text-navy">{lp.outcomeTitle}</h2>
              <p className="mt-4 text-body text-ink-soft">{next.duration}</p>
            </div>
            <ul className="col-span-4 grid gap-4 sm:grid-cols-3 md:col-span-8 lg:col-span-8">
              {next.learn.map((l) => (
                <li key={l} className="kd-panel flex flex-col gap-4 rounded-xl p-6">
                  <span className="grid h-11 w-11 place-items-center rounded-full bg-ice text-ocean"><Check size={20} aria-hidden /></span>
                  <span className="font-display text-h4 font-semibold text-navy">{l}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section aria-labelledby="who-title" className="section bg-ice pt-0 md:pt-0">
        <div className="wrap grid-12 gap-y-6 pt-[clamp(3rem,2rem+4vw,6rem)]">
          <h2 id="who-title" className="col-span-4 text-h2 tracking-display text-navy md:col-span-8 lg:col-span-4">{lp.whoTitle}</h2>
          <ul className="col-span-4 flex flex-wrap gap-3 md:col-span-8 lg:col-span-8">
            {lp.who.map((w) => (
              <li key={w} className="kd-chip rounded-pill bg-white px-5 py-3 font-medium text-navy">{w}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* Without an open group the closing band below says so (one invitation, not two) */}
      {next && <CoursesSection courses={open} />}

      <section id={next ? undefined : 'qruplar'} data-tone="dark" aria-labelledby="lp-final-title" className="ground-deep relative isolate overflow-hidden">
        <PrintField variant="band" className="absolute inset-0 -z-10 opacity-60" />
        <div className="wrap py-[clamp(4rem,3rem+4vw,7rem)] text-center">
          <h2 id="lp-final-title" className="mx-auto max-w-[20ch] text-h2 tracking-display text-white">{next ? lp.finalTitle : lp.noGroupTitle}</h2>
          <p className="mx-auto mt-5 max-w-[46ch] text-lead text-white/80">{next ? lp.finalLead : lp.noGroupText}</p>
          <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
            <Link href={register} className="btn btn-light px-7">
              {mainLabel}
              <ArrowRight size={18} aria-hidden className="btn-icon" />
            </Link>
            {wa && (
              <a href={wa} target="_blank" rel="noopener noreferrer" className="btn btn-ghost-light px-7">
                <MessageCircle size={18} aria-hidden />
                {t.courses.whatsapp}
                <span className="sr-only">{t.common.newWindow}</span>
              </a>
            )}
          </div>
        </div>
      </section>

      <section aria-labelledby="lp-faq-title" className="section bg-cloud">
        <div className="wrap grid-12 gap-y-8">
          <h2 id="lp-faq-title" className="col-span-4 text-h2 tracking-display text-navy md:col-span-8 lg:col-span-4">{lp.faqTitle}</h2>
          <div className="col-span-4 md:col-span-8 lg:col-span-8">
            <Accordion items={lp.faq.map((f) => ({ q: f.q, a: f.a }))} />
          </div>
        </div>
      </section>
    </>
  );
}
