import { PhotoNote } from '@/components/ui/PhotoNote';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { PageHero } from '@/components/ui/PageHero';
import { ReviewNote } from '@/components/ui/ReviewNote';
import { SourceList } from '@/components/ui/SourceList';
import { Timeline } from '@/components/home/Timeline';
import { Parallax } from '@/components/motion/Parallax';
import { RevealText } from '@/components/motion/RevealText';
import { Reveal } from '@/components/motion/Reveal';
import { partners, site, team } from '@/content/site';
import { S } from '@/content/sources';
import { M } from '@/content/media';
import { getFlagshipProject } from '@/lib/content';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Haqqımızda',
  description: '“Karlara Dəstək” İctimai Birliyi eşitmə məhdudiyyətli şəxslərin sosial və mədəni inteqrasiyasına dəstək verir: işarət dili, təlim, sosial layihələr və maarifləndirmə.',
  path: '/haqqimizda',
});

const ext = <span className="sr-only">(yeni pəncərədə açılır)</span>;

export default async function AboutPage() {
  const flagship = await getFlagshipProject();

  return (
    <>
      <PageHero title="Haqqımızda" lead={`${site.legalName}. ${site.mission}.`} crumbs={[{ label: 'Haqqımızda' }]} gesture="greet">
        <p className="mt-4 text-body-sm text-ink-mute">İngiliscə adı: {site.englishName}</p>
      </PageHero>

      <div className="wrap">
        <Parallax className="aspect-[16/10] rounded-xl bg-ice md:aspect-[21/9]" amount={50}>
          <Image src={M.festivalStage.src} alt={M.festivalStage.alt} fill priority sizes="100vw" className="object-cover" style={{ objectPosition: M.festivalStage.focus }} />
        </Parallax>
        <PhotoNote media={M.festivalStage} />
      </div>

      <section aria-labelledby="who" className="section">
        <div className="wrap grid-12 gap-y-10">
          <h2 id="who" className="col-span-4 text-h2 tracking-display md:col-span-8 lg:col-span-4">Kim olduğumuz</h2>
          <div className="col-span-4 md:col-span-8 lg:col-span-7 lg:col-start-6">
            <p className="font-display font-semibold text-h3 leading-snug">{site.narrative}</p>
            <div className="mt-4"><ReviewNote status="needs-approval" /></div>
            <h3 className="mt-12 font-sans text-body font-semibold">Fəaliyyət istiqamətlərimiz</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {site.focusAreas.map((a) => (
                <li key={a} className="rounded-pill bg-ice px-4 py-2 text-body-sm font-medium text-ocean">{a}</li>
              ))}
            </ul>
            <SourceList sources={[S.igProfile]} className="mt-8" />
          </div>
        </div>
      </section>

      <section aria-labelledby="vision" className="bg-navy text-white">
        <div className="wrap section">
          <RevealText as="h2" id="vision" text="Gələcəyə baxışımız" className="text-h2 tracking-display text-white" />
          <p className="mt-8 max-w-[34ch] font-display font-semibold text-h2 leading-tight text-sky">{site.vision}</p>
          <ul className="mt-16 grid gap-x-8 gap-y-10 border-t border-white/15 pt-12 sm:grid-cols-2 lg:grid-cols-5">
            {site.values.map((v, i) => (
              <li key={v.title}>
                <Reveal delay={i * 0.06}>
                  <h3 className="font-display font-semibold text-h4 text-white">{v.title}</h3>
                  <p className="mt-3 text-body-sm text-white/75">{v.text}</p>
                </Reveal>
              </li>
            ))}
          </ul>
          <p className="mt-10 text-body-sm text-white/60">Baxış və dəyərlər sayt üçün təklif olunub; Birlik təsdiqləyənə qədər qaralama sayılır.</p>
        </div>
      </section>

      {flagship && (
        <section aria-labelledby="path" className="section">
          <div className="wrap grid-12 gap-y-12">
            <div className="col-span-4 md:col-span-8 lg:col-span-4">
              <div className="lg:sticky lg:top-[calc(var(--header-h)+2.5rem)]">
                <RevealText as="h2" id="path" text="Yolumuzdan anlar" className="text-h2 tracking-display" />
                <p className="mt-6 max-w-[36ch] text-body text-ink-soft">
                  Jestdili.az layihəsi 2019-cu ilin dekabrından davam edir. Birliyin təsis tarixi və tam tarixçəsi açıq mənbələrdə dərc olunmayıb.
                </p>
                <div className="mt-4"><ReviewNote status="needs-approval" text="Təsis ili və tarixçə Birlikdən gözlənilir." /></div>
                <Link href={`/layiheler/${flagship.slug}`} className="btn btn-secondary mt-8 px-6">Layihənin hekayəsi <ArrowRight size={18} aria-hidden className="btn-icon" /></Link>
              </div>
            </div>
            <div className="col-span-4 md:col-span-8 lg:col-span-7 lg:col-start-6">
              <Timeline items={flagship.milestones} tone="light" />
            </div>
          </div>
        </section>
      )}

      <section aria-labelledby="team" className="section border-t border-line">
        <div className="wrap grid-12 gap-y-10">
          <h2 id="team" className="col-span-4 text-h2 tracking-display md:col-span-8 lg:col-span-4">Rəhbərlik</h2>
          <ul className="col-span-4 grid gap-8 sm:grid-cols-2 md:col-span-8 lg:col-span-7 lg:col-start-6">
            {team.map((p) => (
              <li key={p.name} className="rounded-lg border border-line p-8">
                <span aria-hidden className="grid h-14 w-14 place-items-center rounded-pill bg-sky font-display font-semibold text-h4 text-navy">
                  {p.name.split(' ').map((x) => x[0]).join('')}
                </span>
                <h3 className="mt-6 text-h3">{p.name}</h3>
                <p className="mt-1 text-body font-medium text-ocean">{p.role}</p>
                {p.note && <p className="mt-2 text-body-sm text-ink-soft">{p.note}</p>}
                <SourceList sources={p.sources} className="mt-6" />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="partners" className="section bg-ice">
        <div className="wrap">
          <RevealText as="h2" id="partners" text="Tərəfdaşlar və əməkdaşlıq" className="text-h2 tracking-display" />
          <ul className="mt-12 divide-y divide-line-strong border-y border-line-strong">
            {partners.map((p) => (
              <li key={p.name} className="grid gap-3 py-8 md:grid-cols-12 md:gap-8">
                <h3 className="text-h3 md:col-span-4">
                  {p.url ? (
                    <a href={p.url} target="_blank" rel="noopener noreferrer" className="group inline-flex items-start gap-2">
                      <span className="draw-line pb-0.5">{p.name}</span>
                      <ArrowUpRight size={20} aria-hidden className="mt-1 shrink-0" />{ext}
                    </a>
                  ) : p.name}
                </h3>
                <p className="text-body text-ink-soft md:col-span-5">{p.relation}</p>
                <div className="md:col-span-3">
                  <ul className="space-y-1">
                    {p.sources.slice(0, 2).map((s) => (
                      <li key={s.url}><a href={s.url} target="_blank" rel="noopener noreferrer" className="link inline-flex min-h-[32px] items-center text-body-sm text-ink-mute">{s.label}{ext}</a></li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="cta" className="section">
        <div className="wrap flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
          <h2 id="cta" className="max-w-[16ch] text-h1 tracking-display">{site.socialLine}</h2>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link href="/qosul" className="btn btn-primary px-7">Bizə qoşulun <ArrowRight size={18} aria-hidden className="btn-icon" /></Link>
            <Link href="/elaqe" className="btn btn-secondary px-7">Əlaqə</Link>
          </div>
        </div>
      </section>
    </>
  );
}
