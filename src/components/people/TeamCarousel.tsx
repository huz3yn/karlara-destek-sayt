import Image from 'next/image';
import Link from '@/i18n/link';
import { ArrowRight } from 'lucide-react';
import { CenterRow } from '@/components/people/CenterRow';
import type { Source } from '@/content/types';
import { getT } from '@/i18n/server';

/**
 * Leadership carousel on /haqqimizda (design 7 of the 2026-12-18 samples, chosen 2026-12-20): the card in
 * the middle comes forward, the others step back. Leadership first, then the board; ready for 10+ people.
 * The heading sits beside the first card and a join action beside the last (see CenterRow).
 */
export type TeamCard = { name: string; role: string; area?: string; photo?: string; focus?: string; sources?: Source[] };

const initials = (n: string) => n.split(' ').map((w) => w[0]).join('').slice(0, 2).toUpperCase();

export function TeamCarousel({ people, title, headingId }: { people: TeamCard[]; title: string; headingId: string }) {
  const t = getT();
  const lead = (
    <h2 id={headingId} className="w-full text-center text-h2 tracking-display lg:max-w-[12ch] lg:text-left lg:text-h1">{title}</h2>
  );
  const end = (
    <div className="max-w-[22rem] text-right">
      <p className="text-body text-ink-soft">{t.joinPage.metaDescription}</p>
      <Link href="/qosul" className="btn btn-primary mt-6 px-6">
        {t.joinPage.title}
        <ArrowRight size={18} aria-hidden className="btn-icon" />
      </Link>
    </div>
  );
  return (
    <CenterRow prev={t.common.previous} next={t.common.next} labelledBy={headingId} lead={lead} end={end}>
      {people.map((p, i) => (
        <li key={`${p.name}-${i}`} className="kd-center-item w-[16rem] shrink-0 snap-center sm:w-[19rem]">
          <article className="kd-panel flex h-full flex-col overflow-hidden rounded-xl">
            <span className="kd-person-photo relative block aspect-square overflow-hidden">
              {p.photo ? (
                <Image src={p.photo} alt={p.name} fill draggable={false} sizes="(min-width: 600px) 304px, 256px" className="object-cover" style={{ objectPosition: p.focus ?? '50% 28%' }} />
              ) : (
                <span aria-hidden className="kd-initials absolute inset-0 grid place-items-center">
                  <span className="grid h-28 w-28 place-items-center rounded-full font-display text-[2.25rem] font-bold tracking-[0.04em] text-white">{initials(p.name)}</span>
                </span>
              )}
            </span>
            <div className="flex flex-1 flex-col p-5 text-center">
              <h3 className="font-display text-h4 font-semibold text-navy">{p.name}</h3>
              <p className="mt-1 text-body-sm font-semibold text-ocean">{p.role}</p>
              {p.area && <p className="mt-1 text-body-sm text-ink-mute">{p.area}</p>}
              {p.sources && p.sources.length > 0 && (
                <div className="mt-auto pt-4">
                  <div className="border-t border-line pt-3">
                    <p className="text-[0.8125rem] font-semibold text-ink">{p.sources.length > 1 ? t.common.sources : t.common.source}</p>
                    <ul className="flex flex-wrap justify-center gap-x-3">
                      {p.sources.map((s) => (
                        <li key={s.url} className="text-[0.8125rem]">
                          <a href={s.url} target="_blank" rel="noopener noreferrer" className="link inline-flex min-h-[32px] items-center">
                            {s.label}
                            <span className="sr-only"> ({t.common.externalLink})</span>
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}
            </div>
          </article>
        </li>
      ))}
    </CenterRow>
  );
}
