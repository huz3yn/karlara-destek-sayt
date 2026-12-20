import Image from 'next/image';
import { PageHero } from '@/components/ui/PageHero';
import { Accordion } from '@/components/ui/Accordion';
import { InquiryForm } from '@/components/forms/InquiryForm';
import { getInvolvementFaq, getMedia, getOpenCourses } from '@/lib/content';
import type { FormKind } from '@/lib/forms';
import { formatDate } from '@/lib/format';
import { pageMetadata } from '@/lib/seo';
import { getT, resolveLocale, type LocaleParams } from '@/i18n/server';

export async function generateMetadata({ params }: LocaleParams) {
  const locale = await resolveLocale(params);
  const t = getT();
  return pageMetadata({ title: t.joinPage.title, description: t.joinPage.metaDescription, path: '/qosul' });
}

const kinds = ['konullu', 'terefdas', 'istirak'] as const satisfies readonly FormKind[];

type Props = { searchParams: Promise<{ forma?: string; kurs?: string }> };

export default async function JoinPage({ params, searchParams }: Props & LocaleParams) {
  const locale = await resolveLocale(params);
  const t = getT();
  const [involvementFaq, { M }] = await Promise.all([getInvolvementFaq(locale), getMedia(locale)]);
  const { forma, kurs } = await searchParams;
  // A course group from the lessons page: the form opens on "istirak" with that group shown
  const c = kurs ? (await getOpenCourses(locale)).find((x) => x.slug === kurs) : undefined;
  const course = c ? { slug: c.slug, title: c.title, meta: `${formatDate(c.start, locale)} · ${c.place} · ${c.price}` } : undefined;
  const initial = course ? 'istirak' : kinds.find((k) => k === forma);

  return (
    <>
      <PageHero
        title={t.joinPage.title}
        lead={t.joinPage.lead}
        crumbs={[{ label: t.joinPage.title }]}
      />

      {/* The three ways in are chosen inside the form itself, so they are not listed twice on the page. */}
      <section id="muraciet" aria-labelledby="form-title" className="section scroll-mt-[var(--header-h)] bg-ice">
        <div className="wrap grid-12 gap-y-12">
          <div className="col-span-4 md:col-span-8 lg:col-span-4">
            <div className="lg:sticky lg:top-[calc(var(--header-h)+2.5rem)]">
              <h2 id="form-title" className="text-h2 tracking-display">{t.joinPage.formTitle}</h2>
              <p className="mt-4 max-w-[36ch] text-body text-ink-soft">{t.joinPage.formNote}</p>
              <div className="relative mt-10 hidden aspect-[4/5] overflow-hidden rounded-lg lg:block">
                <Image src={M.festivalEnsemble.src} alt={M.festivalEnsemble.alt} fill sizes="30vw" className="object-cover" style={{ objectPosition: M.festivalEnsemble.focus }} />
              </div>
            </div>
          </div>
          <div className="col-span-4 md:col-span-8 lg:col-span-7 lg:col-start-6">
            <InquiryForm key={`${initial ?? 'none'}-${course?.slug ?? ''}`} kinds={[...kinds]} initialKind={initial} kindHints={t.join.who} course={course} />
          </div>
        </div>
      </section>

      <section aria-labelledby="jfaq" className="section">
        <div className="wrap grid-12 gap-y-10">
          <h2 id="jfaq" className="col-span-4 text-h2 tracking-display md:col-span-8 lg:col-span-4">{t.joinPage.faq}</h2>
          <div className="col-span-4 md:col-span-8 lg:col-span-7 lg:col-start-6"><Accordion items={involvementFaq} /></div>
        </div>
      </section>
    </>
  );
}
