import { PhotoNote } from '@/components/ui/PhotoNote';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { ReviewNote } from '@/components/ui/ReviewNote';
import { SourceList } from '@/components/ui/SourceList';
import { RevealText } from '@/components/motion/RevealText';
import { Parallax } from '@/components/motion/Parallax';
import { GestureLine } from '@/components/motion/GestureLine';
import { getActivities, getActivity, getProject } from '@/lib/content';
import { isExternal } from '@/lib/format';
import { pageMetadata } from '@/lib/seo';

type Params = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return (await getActivities()).map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: Params) {
  const a = await getActivity((await params).slug);
  if (!a) return {};
  return pageMetadata({ title: a.title, description: a.summary, path: `/fealiyyetimiz/${a.slug}`, image: a.cover.src });
}

export default async function ActivityPage({ params }: Params) {
  const a = await getActivity((await params).slug);
  if (!a) notFound();
  const [all, ...projects] = await Promise.all([getActivities(), ...a.relatedProjects.map((s) => getProject(s))]);
  const others = all.filter((x) => x.slug !== a.slug);
  const external = isExternal(a.cta.href);

  return (
    <>
      <section className="relative overflow-hidden pb-14 pt-[calc(var(--header-h)+3rem)] md:pt-[calc(var(--header-h)+3.5rem)]">
        <div className="wrap">
          <Breadcrumbs items={[{ href: '/fealiyyetimiz', label: 'Fəaliyyətimiz' }, { label: a.title }]} />
          <div className="mt-10 grid-12 items-end gap-y-8">
            <div className="col-span-4 md:col-span-8 lg:col-span-12">
              <RevealText as="h1" text={a.title} immediate className="text-mega tracking-display" />
            </div>
            <div className="col-span-4 md:col-span-8 lg:col-span-6 lg:col-start-7">
              <p className="text-lead text-ink-soft">{a.summary}</p>
              <div className="mt-5"><ReviewNote status={a.status} /></div>
            </div>
          </div>
        </div>
      </section>

      <div className="wrap">
        {a.cover.width >= 1000 ? (
          <Parallax className="aspect-[16/10] rounded-xl bg-ice md:aspect-[21/9]" amount={50}>
            <Image src={a.cover.src} alt={a.cover.alt} fill priority sizes="100vw" className="object-cover" style={{ objectPosition: a.cover.focus }} />
          </Parallax>
        ) : (
          /* Low-resolution source (a TV frame): shown at a size it can hold */
          <div className="relative aspect-video overflow-hidden rounded-xl bg-ice lg:w-8/12">
            <Image src={a.cover.src} alt={a.cover.alt} fill priority sizes="(min-width: 1080px) 60vw, 100vw" className="object-cover" style={{ objectPosition: a.cover.focus }} />
          </div>
        )}
        <PhotoNote media={a.cover} />
      </div>

      <section className="section">
        <div className="wrap grid-12 gap-y-14">
          <div className="col-span-4 md:col-span-8 lg:col-span-6">
            <h2 className="sr-only">Təsvir</h2>
            <div className="prose-kd text-[1.125rem]">{a.body.map((p, i) => <p key={i}>{p}</p>)}</div>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              {external ? (
                <a href={a.cta.href} target="_blank" rel="noopener noreferrer" className="btn btn-primary px-7">
                  {a.cta.label} <ArrowUpRight size={18} aria-hidden /><span className="sr-only">(yeni pəncərədə açılır)</span>
                </a>
              ) : (
                <Link href={a.cta.href} className="btn btn-primary px-7">{a.cta.label} <ArrowRight size={18} aria-hidden className="btn-icon" /></Link>
              )}
              <Link href="/elaqe" className="btn btn-secondary px-7">Sualınız var?</Link>
            </div>
          </div>
          <div className="col-span-4 space-y-12 md:col-span-8 lg:col-span-5 lg:col-start-8">
            <div>
              <h2 className="text-h3">Nə təklif edir</h2>
              <ul className="mt-6 space-y-4">
                {a.offers.map((o) => (
                  <li key={o} className="flex gap-4 border-b border-line pb-4 text-body text-ink">
                    <span className="mt-1 grid h-6 w-6 shrink-0 place-items-center rounded-pill bg-sky text-ocean"><Check size={14} aria-hidden /></span>
                    {o}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="text-h3">Kimlər üçün faydalıdır</h2>
              <ul className="mt-6 flex flex-wrap gap-2">
                {a.audience.map((x) => <li key={x} className="rounded-pill border border-line-strong px-4 py-2 text-body-sm text-ink">{x}</li>)}
              </ul>
            </div>
            <SourceList sources={a.sources} />
          </div>
        </div>
      </section>

      {projects.filter(Boolean).length > 0 && (
        <section aria-labelledby="rel-projects" className="relative overflow-hidden bg-ice">
          <GestureLine name="sweep" className="pointer-events-none absolute -right-10 top-6 w-[520px] max-w-none text-ocean/20" tip={false} />
          <div className="wrap section relative">
            <h2 id="rel-projects" className="text-h2 tracking-display">Əlaqəli layihələr</h2>
            <ul className="mt-10 grid gap-6 md:grid-cols-2">
              {projects.filter(Boolean).map((p) => (
                <li key={p!.slug}>
                  <Link href={`/layiheler/${p!.slug}`} className="group flex h-full flex-col justify-between gap-8 rounded-lg bg-surface p-8 transition-[transform,box-shadow] duration-500 ease-out hover:-translate-y-0.5 hover:shadow-lift">
                    <span>
                      <span className="text-body-sm text-ink-mute">{p!.period}</span>
                      <span className="mt-2 block font-display font-semibold text-h3">{p!.title}</span>
                      <span className="mt-3 block text-body-sm text-ink-soft">{p!.summary}</span>
                    </span>
                    <span className="inline-flex items-center gap-2 text-body-sm font-semibold text-ocean">Layihəyə baxın <ArrowRight size={16} aria-hidden className="transition-transform group-hover:translate-x-1" /></span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <nav aria-labelledby="other-acts" className="section">
        <div className="wrap">
          <h2 id="other-acts" className="text-h3">Digər istiqamətlər</h2>
          <ul className="mt-8 grid border-t border-line md:grid-cols-3">
            {others.map((o) => (
              <li key={o.slug} className="border-b border-line md:border-b-0 md:border-r md:last:border-r-0">
                <Link href={`/fealiyyetimiz/${o.slug}`} className="group flex min-h-[120px] items-center justify-between gap-4 py-6 md:px-6 md:first:pl-0">
                  <span className="font-display font-semibold text-h3 transition-transform duration-500 group-hover:translate-x-2">{o.title}</span>
                  <ArrowRight size={22} aria-hidden className="text-ocean" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </>
  );
}
