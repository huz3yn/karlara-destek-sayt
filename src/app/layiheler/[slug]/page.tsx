import { PhotoNote } from '@/components/ui/PhotoNote';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowUpRight } from 'lucide-react';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { Gallery } from '@/components/ui/Gallery';
import { NewsCard } from '@/components/ui/NewsCard';
import { ReviewNote } from '@/components/ui/ReviewNote';
import { SourceList } from '@/components/ui/SourceList';
import { Timeline } from '@/components/home/Timeline';
import { RevealText } from '@/components/motion/RevealText';
import { Parallax } from '@/components/motion/Parallax';
import { getNewsForProject, getProject, getProjects } from '@/lib/content';
import { pageMetadata } from '@/lib/seo';
import { M } from '@/content/media';

type Params = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return (await getProjects()).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Params) {
  const p = await getProject((await params).slug);
  if (!p) return {};
  return pageMetadata({ title: p.title, description: p.summary, path: `/layiheler/${p.slug}`, image: p.cover.src });
}

export default async function ProjectPage({ params }: Params) {
  const p = await getProject((await params).slug);
  if (!p) notFound();
  const news = await getNewsForProject(p.slug);
  // The flagship's own cover is a logo lockup; the page opens on a photograph instead.
  const heroImage = p.flagship ? M.festivalApplause : p.cover;

  return (
    <>
      <section className="pb-14 pt-[calc(var(--header-h)+3rem)] md:pt-[calc(var(--header-h)+3.5rem)]">
        <div className="wrap">
          <Breadcrumbs items={[{ href: '/layiheler', label: 'Layihələr' }, { label: p.title }]} />
          <div className="mt-10 flex flex-wrap gap-3 text-body-sm text-ink-mute">
            <span className="rounded-pill bg-ice px-3 py-1 font-medium text-ocean">{p.period}</span>
            <span className="rounded-pill border border-line px-3 py-1">Rolumuz: {p.role}</span>
          </div>
          <RevealText as="h1" text={p.title} immediate className="mt-6 text-mega tracking-display" />
          <p className="mt-6 max-w-[40ch] font-display font-semibold text-h3 text-ocean">{p.subtitle}</p>
          <div className="mt-6"><ReviewNote status={p.status} /></div>
        </div>
      </section>

      <div className="wrap">
        <Parallax className="aspect-[16/10] rounded-xl bg-ice md:aspect-[21/9]" amount={50}>
          <Image src={heroImage.src} alt={heroImage.alt} fill priority sizes="100vw" className="object-cover" style={{ objectPosition: heroImage.focus }} />
        </Parallax>
        <PhotoNote media={heroImage} />
      </div>

      <section className="section">
        <div className="wrap grid-12 gap-y-14">
          <div className="col-span-4 md:col-span-8 lg:col-span-7">
            <h2 className="text-h2 tracking-display">Layihə haqqında</h2>
            <div className="prose-kd mt-8 text-[1.125rem]">{p.body.map((x, i) => <p key={i}>{x}</p>)}</div>
            {p.externalUrl && (
              <a href={p.externalUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary mt-10 px-7">
                Platformaya keçin <ArrowUpRight size={18} aria-hidden /><span className="sr-only">(yeni pəncərədə açılır)</span>
              </a>
            )}
          </div>
          <aside className="col-span-4 space-y-12 md:col-span-8 lg:col-span-4 lg:col-start-9">
            {p.facts.length > 0 && (
              <dl className="grid grid-cols-2 gap-6 lg:grid-cols-1">
                {p.facts.map((f) => (
                  <div key={f.label} className="border-t border-line pt-5">
                    <dt className="sr-only">{f.label}</dt>
                    <dd>
                      <span className="block font-display font-semibold text-h1 leading-none text-ocean">{f.value}</span>
                      <span className="mt-2 block text-body-sm text-ink-soft">{f.label}</span>
                    </dd>
                  </div>
                ))}
              </dl>
            )}
            <div>
              <h2 className="font-sans text-body-sm font-semibold">Tərəfdaşlar</h2>
              <ul className="mt-3 flex flex-wrap gap-2">{p.partners.map((x) => <li key={x} className="rounded-pill border border-line-strong px-4 py-2 text-body-sm">{x}</li>)}</ul>
            </div>
            <SourceList sources={p.sources} />
          </aside>
        </div>
      </section>

      {p.milestones.length > 0 && (
        <section aria-labelledby="ms-title" className="bg-navy text-white">
          <div className="wrap section grid-12 gap-y-12">
            <div className="col-span-4 md:col-span-8 lg:col-span-4">
              <div className="lg:sticky lg:top-[calc(var(--header-h)+2.5rem)]">
                <RevealText as="h2" id="ms-title" text="Yol xəritəsi" className="text-h2 tracking-display text-white" />
                <p className="mt-6 max-w-[36ch] text-body text-sky">{p.milestones[0].dateLabel} – {p.milestones[p.milestones.length - 1].dateLabel}. Hər addımın mənbəyi göstərilib.</p>
              </div>
            </div>
            <div className="col-span-4 md:col-span-8 lg:col-span-7 lg:col-start-6">
              <Timeline items={p.milestones} />
            </div>
          </div>
        </section>
      )}

      {p.gallery.length > 0 && (
        <section aria-labelledby="gal-title" className="section">
          <div className="wrap">
            <h2 id="gal-title" className="text-h2 tracking-display">Fotolar</h2>
            <div className="mt-10"><Gallery images={p.gallery} /></div>
          </div>
        </section>
      )}

      {news.length > 0 && (
        <section aria-labelledby="pnews" className="section border-t border-line">
          <div className="wrap">
            <h2 id="pnews" className="text-h2 tracking-display">Layihə xəbərləri</h2>
            <div className="mt-12 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
              {news.slice(0, 6).map((n) => <NewsCard key={n.slug} item={n} />)}
            </div>
            {news.length > 6 && <Link href="/xeberler" className="btn btn-secondary mt-12">Bütün xəbərlər</Link>}
          </div>
        </section>
      )}
    </>
  );
}
