import Link from '@/i18n/link';
import { ArrowUpRight } from 'lucide-react';
import { PrintField } from '@/components/motion/PrintField';
import { RevealText } from '@/components/motion/RevealText';
import { getT } from '@/i18n/server';

const kinds = ['konullu', 'terefdas', 'istirak'] as const;

/** Closing invitation: three ways in, joined on one signal line like nodes of the same network. */
export function JoinBand() {
  const t = getT();
  const paths = kinds.map((k) => ({ href: `/qosul?forma=${k}`, ...t.home.joinPaths[k] }));
  return (
    <section aria-labelledby="join-title" className="ground-ice relative isolate overflow-hidden">
      <PrintField variant="band" tone="light" className="absolute inset-0 -z-10 opacity-70" />
      <div className="wrap section relative">
        <p className="eyebrow">{t.home.joinEyebrow}</p>
        <RevealText as="h2" id="join-title" text={t.join.title} className="mt-6 max-w-[18ch] text-mega font-extrabold tracking-display text-navy" />

        <ol className="kd-tiles relative mt-16 grid gap-5 md:grid-cols-3 md:gap-6">
          {/* The line that ties the three ways together */}
          <span aria-hidden className="absolute left-6 right-6 top-[30px] hidden h-[2px] rounded-pill bg-signal opacity-60 md:block" />
          {paths.map((p) => (
            <li key={p.href} className="relative">
              <Link
                href={p.href}
                className="kd-tile group flex h-full min-h-[200px] flex-col gap-6 rounded-lg border border-line bg-surface p-7 shadow-[0_1px_0_rgb(var(--c-line))] transition-[transform,box-shadow,border-color] duration-500 ease-out hover:-translate-y-1 hover:border-ocean/40 hover:shadow-lift"
              >
                {/* Dot and arrow share the top row, so the title gets the full width (long RU words at 820px) */}
                <span className="flex items-center justify-between gap-4">
                  <span aria-hidden className="relative grid h-[18px] w-[18px] place-items-center rounded-full bg-ocean ring-4 ring-ice transition-transform duration-500 group-hover:scale-125">
                    <span className="h-1.5 w-1.5 rounded-full bg-white" />
                  </span>
                  <ArrowUpRight size={22} aria-hidden className="shrink-0 text-ocean transition-transform duration-500 ease-out group-hover:-translate-y-1 group-hover:translate-x-1" />
                </span>
                <span className="font-display text-h3 font-bold tracking-tightish text-navy">{p.title}</span>
                <span className="mt-auto text-body-sm text-ink-soft">{p.text}</span>
              </Link>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
