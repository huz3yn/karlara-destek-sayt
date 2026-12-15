import Link from '@/i18n/link';
import { ArrowRight } from 'lucide-react';
import { PageHero } from '@/components/ui/PageHero';
import { ActivitiesList } from '@/components/activities/ActivitiesList';
import { RevealText } from '@/components/motion/RevealText';
import { Reveal } from '@/components/motion/Reveal';
import { getActivities, getSite } from '@/lib/content';
import { pageMetadata } from '@/lib/seo';
import { getT, resolveLocale, type LocaleParams } from '@/i18n/server';
import { StableT } from '@/components/ui/StableT';
import { fill } from '@/i18n';

export async function generateMetadata({ params }: LocaleParams) {
  const locale = await resolveLocale(params);
  const t = getT();
  return pageMetadata({ title: t.activities.title, description: t.activities.metaDescription, path: '/fealiyyetimiz' });
}

export default async function ActivitiesPage({ params }: LocaleParams) {
  const locale = await resolveLocale(params);
  const t = getT();
  const [activities, site] = await Promise.all([getActivities(locale), getSite(locale)]);
  const audiences = t.activities.audiences;
  return (
    <>
      <PageHero
        title={t.activities.title}
        lead={fill(t.activities.lead, { mission: site.mission })}
        crumbs={[{ label: t.activities.title }]}
      />
      <section aria-label={t.activities.areas} className="pb-section">
        <div className="wrap">
          <ActivitiesList activities={activities} />
        </div>
      </section>

      <section aria-labelledby="audience-title" className="section bg-navy text-white">
        <div className="wrap grid-12 gap-y-12">
          <div className="col-span-4 md:col-span-8 lg:col-span-5">
            <RevealText as="h2" id="audience-title" text={t.activities.audienceTitle} className="text-h2 tracking-display text-white" />
            <p className="mt-6 max-w-[42ch] text-body text-sky">{t.activities.audienceLead}</p>
          </div>
          <ul className="col-span-4 grid gap-px overflow-hidden rounded-lg bg-white/15 sm:grid-cols-2 md:col-span-8 lg:col-span-7">
            {audiences.map((a, i) => (
              <Reveal as="li" key={a.title} delay={i * 0.08} className="bg-navy p-7">
                <h3 className="font-display font-semibold text-h4 text-white">{a.title}</h3>
                <p className="mt-3 text-body-sm text-sky">{a.text}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="next-title" className="section">
        <div className="wrap flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
          <h2 id="next-title" className="max-w-[18ch] text-h2 tracking-display">{t.activities.nextTitle}</h2>
          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Link href="/qosul?forma=istirak" className="btn btn-primary px-7"><StableT k="activities.nextInterest" /> <ArrowRight size={18} aria-hidden className="btn-icon" /></Link>
            <Link href="/elaqe" className="btn btn-secondary px-7"><StableT k="activities.nextAsk" /></Link>
          </div>
        </div>
      </section>
    </>
  );
}
