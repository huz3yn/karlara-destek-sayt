import { ArrowUpRight } from 'lucide-react';
import { Poppins } from 'next/font/google';
import { getLocale, getT } from '@/i18n/server';
import { ChevirHands, ChevirLogo } from './ChevirHands';
import { CHEVIR_WORDMARK } from './chevirAssets';

/** Chevir's own typeface, loaded only where this window is shown */
const poppins = Poppins({ subsets: ['latin', 'latin-ext'], weight: ['400', '700'], display: 'swap' });

/**
 * A small window onto chevirapp.com (a project of the Association), repeating its hero: Chevir's logo,
 * tagline, the recorded hand animation over the faint "chevir" wordmark, and its two buttons. Every part
 * is a real link in the visitor's language.
 */
export function ChevirPreview() {
  const t = getT();
  const locale = getLocale();
  const home = `https://chevirapp.com/${locale === 'az' ? '' : `${locale}/`}`;
  const ext = { target: '_blank', rel: 'noopener noreferrer' } as const;
  const nw = <span className="sr-only">{t.common.newWindow}</span>;

  return (
    <div role="group" aria-label={t.home.chevirPanel} className={`kd-window kd-chevir overflow-hidden rounded-lg text-[#091638] shadow-lift ring-1 ring-white/10 ${poppins.className}`}>
      {/* Window bar: says where these links go */}
      <div aria-hidden className="flex items-center gap-3 border-b border-line bg-cloud px-4 py-3">
        <span className="flex gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-line-strong" />
          <span className="h-2.5 w-2.5 rounded-full bg-line-strong" />
          <span className="h-2.5 w-2.5 rounded-full bg-line-strong" />
        </span>
        <span className="flex-1 truncate rounded-pill bg-surface px-3 py-1 font-sans text-body-sm text-ink-mute">chevirapp.com</span>
      </div>

      <div className="kd-chevir-hero relative isolate">
        {/* Like on chevirapp.com, the hands are drawn over the whole hero */}
        <ChevirHands className="pointer-events-none absolute inset-0 z-0 h-full w-full" />
        {/* The site's own bar, in miniature */}
        <div className="relative z-[2] flex items-center justify-between gap-3 px-5 pt-4 md:px-6">
          <a href={home} {...ext} className="inline-flex items-center gap-2 text-[0.95rem] font-bold tracking-tight text-[#0021BF]">
            <ChevirLogo className="h-6 w-6" />
            Chevir{nw}
          </a>
          <span className="flex items-center gap-2">
            <a href="https://chevirapp.com/tercume/" {...ext} className="kd-chevir-btn kd-chevir-btn--line inline-flex">
              {t.home.chevirTry}
              {nw}
            </a>
            <a href={`${home}#pilot`} {...ext} className="kd-chevir-btn kd-chevir-btn--fill hidden sm:inline-flex">
              {t.home.chevirPilot}
              {nw}
            </a>
          </span>
        </div>

        {/* The whole stage opens the site */}
        <a href={home} {...ext} className="group relative z-[1] block px-5 pb-5 pt-4 md:px-6" aria-label={`${t.home.chevirOpen} ${t.common.newWindow}`}>
          <p aria-hidden className="relative z-[1] text-[clamp(1.5rem,1.1rem+1.6vw,2.25rem)] leading-[1.08] tracking-tight">
            <span className="block font-normal text-[#6081A9]">{t.home.chevirTagLight}</span>
            <span className="block font-bold text-[#0021BF]">{t.home.chevirTagBold}</span>
          </p>

          <div aria-hidden className="relative mt-1 h-[clamp(13rem,9rem+12vw,18.5rem)]">
            <svg viewBox="0 0 81 24" className="kd-chevir-word" preserveAspectRatio="xMidYMax meet">
              {CHEVIR_WORDMARK.map((d) => (
                <path key={d.slice(0, 24)} d={d} fill="currentColor" />
              ))}
            </svg>
          </div>

          <span aria-hidden className="absolute bottom-4 right-5 z-[2] grid h-9 w-9 place-items-center rounded-full bg-white/80 text-[#0021BF] shadow-sm transition-transform duration-300 group-hover:-translate-y-0.5 md:right-6">
            <ArrowUpRight size={18} />
          </span>
        </a>
      </div>
    </div>
  );
}
