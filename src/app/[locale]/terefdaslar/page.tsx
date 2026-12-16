import Link from '@/i18n/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { PageHero } from '@/components/ui/PageHero';
import { SourceList } from '@/components/ui/SourceList';
import { RevealText } from '@/components/motion/RevealText';
import { PrintField } from '@/components/motion/PrintField';
import { getPartners } from '@/lib/content';
import { JsonLd } from '@/components/seo/JsonLd';
import { pageMetadata } from '@/lib/seo';
import type { PartnerGroup, PartnerOrg } from '@/content/types';
import { StableT } from '@/components/ui/StableT';
import { getT, resolveLocale, type LocaleParams } from '@/i18n/server';

export async function generateMetadata({ params }: LocaleParams) {
  const locale = await resolveLocale(params);
  const t = getT();
  return pageMetadata({ title: t.partners.title, description: t.partners.metaDescription, path: '/terefdaslar' });
}
const partnerGroups: Exclude<PartnerGroup, 'sponsor'>[] = ['education', 'state', 'sport', 'ngo'];

function NameLink({ p, className }: { p: PartnerOrg; className?: string }) {
  const ext = <span className="sr-only">{getT().common.newWindow}</span>;
  if (!p.url) return <span className={className}>{p.name}</span>;
  return (
    <a href={p.url} target="_blank" rel="noopener noreferrer" className={`group inline-flex items-start gap-2 ${className ?? ''}`}>
      <span className="draw-line pb-0.5">{p.name}</span>
      <ArrowUpRight size={18} aria-hidden className="mt-1 shrink-0 opacity-70" />
      {ext}
    </a>
  );
}

export default async function PartnersPage({ params }: LocaleParams) {
  const locale = await resolveLocale(params);
  const t = getT();
  const all = await getPartners(locale);
  const sponsors = all.filter((p) => p.group === 'sponsor');
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: t.partners.title,
    mainEntity: { '@type': 'ItemList', itemListElement: all.map((p, i) => ({ '@type': 'ListItem', position: i + 1, item: { '@type': 'Organization', name: p.name, ...(p.url ? { url: p.url } : {}) } })) },
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <PageHero title={t.partners.title} lead={t.partners.lead} crumbs={[{ label: t.partners.title }]} />

      {/* Sponsors: the organisations that funded the work, each with its own dated story */}
      <section aria-labelledby="sponsors" className="ground-deep relative isolate overflow-hidden text-white">
        <PrintField variant="corner" className="absolute inset-0 -z-10 opacity-50" />
        <div className="wrap section relative">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <RevealText as="h2" id="sponsors" text={t.partners.sponsorsTitle} className="text-h2 tracking-display text-white" />
            <p className="max-w-[40ch] text-body text-sky">{t.partners.sponsorsLead}</p>
          </div>

          <ul className="mt-12 grid gap-px overflow-hidden rounded-lg bg-white/15 lg:grid-cols-3">
            {sponsors.map((p) => (
              <li key={p.slug} className="flex flex-col bg-navy-950/60 p-7 backdrop-blur-[2px] md:p-9">
                <p className="text-body-sm font-semibold text-sky">{t.partners.groups.sponsor}</p>
                {/* Names are long in RU/EN («Региональное»): h3 size until the cards are wide enough, so no word overflows */}
                <h3 className="mt-4 hyphens-auto break-words font-display text-h3 font-bold leading-tight tracking-display text-white 2xl:text-h2">
                  <NameLink p={p} />
                </h3>
                <p className="mt-5 text-body text-white/80">{p.summary}</p>
                <ol className="mt-8 space-y-3 border-t border-white/15 pt-6">
                  {p.highlights.map((h) => (
                    <li key={h.dateLabel + h.text} className="grid grid-cols-[3.5rem_1fr] gap-3 text-body-sm">
                      <span className="font-display font-semibold text-sky">{h.dateLabel}</span>
                      <span className="text-white/85">{h.text}</span>
                    </li>
                  ))}
                </ol>
                <SourceList sources={p.sources} tone="dark" labelAs="p" className="mt-auto pt-8" />
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Partners, grouped by kind */}
      <section aria-labelledby="partners-list" className="section">
        <div className="wrap">
          <RevealText as="h2" id="partners-list" text={t.partners.partnersTitle} className="text-h2 tracking-display" />
          <div className="mt-12 space-y-16">
            {partnerGroups.map((g) => {
              const items = all.filter((p) => p.group === g);
              if (items.length === 0) return null;
              return (
                <div key={g} className="grid-12 gap-y-6">
                  <h3 className="col-span-4 font-sans text-body font-semibold text-ocean md:col-span-8 lg:col-span-3">{t.partners.groups[g]}</h3>
                  <ul className="col-span-4 divide-y divide-line border-y border-line md:col-span-8 lg:col-span-9">
                    {items.map((p) => (
                      <li key={p.slug} className="grid gap-3 py-7 md:grid-cols-12 md:gap-8">
                        <h4 className="font-display text-h4 font-semibold text-navy md:col-span-5"><NameLink p={p} /></h4>
                        <div className="md:col-span-7">
                          <p className="text-body text-ink-soft">{p.summary}</p>
                          <p className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-body-sm text-ink-mute">
                            {p.highlights.map((h) => (
                              <span key={h.dateLabel + h.text}><span className="font-semibold text-ink">{h.dateLabel}</span> · {h.text}</span>
                            ))}
                          </p>
                          <SourceList sources={p.sources} labelAs="p" className="mt-4" />
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section aria-labelledby="partner-cta" className="section bg-ice">
        <div className="wrap flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
          <div>
            <h2 id="partner-cta" className="max-w-[20ch] text-h2 tracking-display">{t.partners.ctaTitle}</h2>
            <p className="mt-4 max-w-[52ch] text-body text-ink-soft">{t.partners.ctaText}</p>
          </div>
          <Link href="/qosul?forma=terefdas#muraciet" className="btn btn-primary shrink-0 px-7">
            <StableT k="partners.ctaButton" /> <ArrowRight size={18} aria-hidden className="btn-icon" />
          </Link>
        </div>
      </section>
    </>
  );
}
