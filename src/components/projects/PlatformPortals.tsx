import { ArrowUpRight, Check } from 'lucide-react';
import type { Platform } from '@/content/types';
import { SourceList } from '@/components/ui/SourceList';
import { RevealText } from '@/components/motion/RevealText';
import { ReviewNote } from '@/components/ui/ReviewNote';
import { cx } from '@/lib/format';
import { getT } from '@/i18n/server';
import { Stable } from '@/components/ui/Stable';

/**
 * "Portal" blocks for the platforms: built from this site's own parts (radius, type, buttons, source lists),
 * but each one carries a hint of the platform's own site — Jestdili.az: deep blue with a large sphere;
 * Chevir: pale cloud ground, soft blue glows, light/bold tagline, gradient pill button.
 * Their logos and sign images are not copied.
 */

// Brand hues of the platforms' own sites, used only inside their blocks.
const JD_BLUE = '#1F3A80';
const CH_BLUE = '#0071EF';
const CH_DEEP = '#0021BF';

const Ext = () => <span className="sr-only">{getT().common.newWindow}</span>;

function Features({ items, dark }: { items: string[]; dark?: boolean }) {
  return (
    <ul className="space-y-2.5">
      {items.map((f) => (
        <li key={f} className={cx('flex gap-3 text-body', dark ? 'text-white/90' : 'text-ink-soft')}>
          <Check size={18} aria-hidden className={cx('mt-1 shrink-0', dark ? 'text-sky' : 'text-ocean')} />
          {f}
        </li>
      ))}
    </ul>
  );
}

function Part({ p, dark }: { p: Platform; dark?: boolean }) {
  const t = getT();
  const people = p.people?.filter((x) => x.name && x.role) ?? [];
  return (
    <div className={cx('border-t pt-6', dark ? 'border-white/20' : 'border-line-strong')}>
      <p className={cx('text-body-sm font-semibold', dark ? 'text-sky' : 'text-ocean')}>{t.projects.ourPart}</p>
      <p className={cx('mt-2 max-w-[56ch] text-body', dark ? 'text-white/85' : 'text-ink-soft')}>{p.relation}</p>
      {people.length > 0 && (
        <ul className="mt-3 space-y-1 text-body-sm">
          {people.map((x) => (
            <li key={x.name}><span className="font-semibold">{x.name}</span>, {x.role}</li>
          ))}
        </ul>
      )}
    </div>
  );
}

function Jestdili({ p, v }: { p: Platform; v?: string[] }) {
  return (
    <article aria-labelledby={`pf-${p.slug}`} className="relative isolate overflow-hidden rounded-xl text-white" style={{ backgroundColor: JD_BLUE }}>
      {/* The sphere: Jestdili.az's big blue globe, without its hand mark */}
      <div aria-hidden data-decorative className="pointer-events-none absolute -right-24 top-1/2 -z-10 aspect-square w-[26rem] -translate-y-1/2 rounded-full md:-right-16 md:w-[34rem] lg:right-8 lg:w-[30rem]"
        style={{ background: 'radial-gradient(circle at 34% 30%, #6E9BFF 0%, #2F5BD8 34%, #1B3C9E 62%, #142D78 100%)', boxShadow: '0 40px 120px -20px rgba(8,20,60,.6), inset -24px -30px 60px rgba(5,15,50,.45)' }} />
      <div aria-hidden data-decorative className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-r from-[#1F3A80] via-[#1F3A80]/85 to-transparent lg:via-[#1F3A80]/70" />

      <div className="grid gap-10 p-8 md:p-12 lg:grid-cols-12 lg:p-16">
        <div className="lg:col-span-7">
          <h3 id={`pf-${p.slug}`} className="font-display text-h4 font-semibold text-sky">{p.name}</h3>
          <p className="mt-4 max-w-[16ch] font-display text-h1 font-bold leading-[1.05] tracking-display">{p.tagline}</p>
          <p className="mt-6 max-w-[52ch] text-body text-white/85">{p.summary}</p>
          <div className="mt-8"><Features items={p.features} dark /></div>
          <a href={p.url} target="_blank" rel="noopener noreferrer"
            className="mt-10 inline-flex min-h-[48px] items-center gap-2 rounded-[8px] bg-white px-6 font-semibold text-[#1F3A80] transition-colors hover:bg-ice">
            <Stable text={p.linkLabel} variants={v} /> <ArrowUpRight size={18} aria-hidden /><Ext />
          </a>
        </div>
        <div className="flex flex-col justify-end gap-8 lg:col-span-5">
          <div className="rounded-lg bg-[#142D78]/70 p-6 backdrop-blur-sm">
            <Part p={p} dark />
            <SourceList sources={p.sources} tone="dark" labelAs="p" className="mt-6" />
          </div>
        </div>
      </div>
    </article>
  );
}

function Chevir({ p, v }: { p: Platform; v?: string[] }) {
  // Chevir sets its tagline in two weights: a light line, then a bold one.
  const words = p.tagline.split(' ');
  const cut = Math.ceil(words.length / 2);
  return (
    <article aria-labelledby={`pf-${p.slug}`} className="relative isolate flex flex-col overflow-hidden rounded-xl border border-[#DCE7F5] bg-[#F3F7FC] p-8 text-[#091638] md:p-10">
      <div aria-hidden data-decorative className="pointer-events-none absolute -right-20 -top-24 -z-10 h-80 w-80 rounded-full opacity-60 blur-3xl" style={{ background: `radial-gradient(circle, ${CH_BLUE}66, transparent 70%)` }} />
      <div aria-hidden data-decorative className="pointer-events-none absolute -bottom-28 -left-16 -z-10 h-72 w-72 rounded-full opacity-40 blur-3xl" style={{ background: `radial-gradient(circle, ${CH_DEEP}55, transparent 70%)` }} />

      <h3 id={`pf-${p.slug}`} className="font-display text-h4 font-bold" style={{ color: CH_BLUE }}>{p.name}</h3>
      <p className="mt-4 font-display text-h2 leading-[1.1] tracking-display">
        <span className="block font-light">{words.slice(0, cut).join(' ')}</span>
        <span className="block font-bold">{words.slice(cut).join(' ')}</span>
      </p>
      <p className="mt-6 max-w-[52ch] text-body text-[#3E5478]">{p.summary}</p>
      <div className="mt-6"><Features items={p.features} /></div>
      <div className="mt-8"><Part p={p} /></div>
      <ReviewNote status={p.status} />
      <div className="mt-auto flex flex-col items-start gap-6 pt-8">
        <a href={p.url} target="_blank" rel="noopener noreferrer"
          className="inline-flex min-h-[48px] items-center gap-2 rounded-pill px-6 font-semibold text-white shadow-[0_10px_30px_-10px_rgba(0,113,239,.7)] transition-transform hover:-translate-y-0.5"
          style={{ backgroundImage: `linear-gradient(90deg, ${CH_BLUE}, ${CH_DEEP})` }}>
          <Stable text={p.linkLabel} variants={v} /> <ArrowUpRight size={18} aria-hidden /><Ext />
        </a>
        <SourceList sources={p.sources} labelAs="p" />
      </div>
    </article>
  );
}

function JestPlus({ p, v }: { p: Platform; v?: string[] }) {
  return (
    <article aria-labelledby={`pf-${p.slug}`} className="relative isolate flex flex-col overflow-hidden rounded-xl bg-ice p-8 md:p-10">
      {/* A phone outline: the app lives on a phone */}
      <div aria-hidden data-decorative className="pointer-events-none absolute -right-10 top-10 -z-10 hidden h-72 w-40 sm:block rotate-[8deg] rounded-[2.2rem] border-[10px] border-white bg-gradient-to-b from-sky/60 to-electric/40 shadow-[0_30px_60px_-30px_rgba(16,43,85,.5)]" />
      <h3 id={`pf-${p.slug}`} className="font-display text-h4 font-semibold text-ocean">{p.name}</h3>
      <p className="mt-4 max-w-[12ch] font-display text-h2 font-bold leading-[1.1] tracking-display text-navy">{p.tagline}</p>
      <p className="mt-6 max-w-[40ch] text-body text-ink-soft">{p.summary}</p>
      <div className="mt-6"><Features items={p.features} /></div>
      <div className="mt-8"><Part p={p} /></div>
      <div className="mt-auto flex flex-col items-start gap-6 pt-8">
        <div className="flex flex-wrap gap-3">
          <a href={p.url} target="_blank" rel="noopener noreferrer" className="btn btn-primary px-6">
            <Stable text={p.linkLabel} variants={v} /> <ArrowUpRight size={18} aria-hidden /><Ext />
          </a>
          {p.secondaryLink && (
            <a href={p.secondaryLink.url} target="_blank" rel="noopener noreferrer" className="btn btn-primary px-6">
              {p.secondaryLink.label} <ArrowUpRight size={18} aria-hidden /><Ext />
            </a>
          )}
        </div>
        <SourceList sources={p.sources} labelAs="p" />
      </div>
    </article>
  );
}

/** labels: the link label of each platform (by slug) in every offered language, so the button keeps one width. */
export function PlatformPortals({ items, labels = {} }: { items: Platform[]; labels?: Record<string, string[]> }) {
  const t = getT();
  const jd = items.find((p) => p.theme === 'jestdili');
  const rest = items.filter((p) => p.theme !== 'jestdili');
  return (
    <section aria-labelledby="platforms" className="section border-t border-line">
      <div className="wrap">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <RevealText as="h2" id="platforms" text={t.projects.platformsTitle} className="text-h2 tracking-display" />
          <p className="max-w-[46ch] text-body text-ink-soft">{t.projects.platformsLead}</p>
        </div>
        <div className="mt-12 space-y-6">
          {jd && <Jestdili p={jd} v={labels[jd.slug]} />}
          <div className="grid gap-6 lg:grid-cols-2">
            {rest.map((p) => (p.theme === 'chevir' ? <Chevir key={p.slug} p={p} v={labels[p.slug]} /> : <JestPlus key={p.slug} p={p} v={labels[p.slug]} />))}
          </div>
        </div>
      </div>
    </section>
  );
}
