import Image from 'next/image';
import Link from '@/i18n/link';
import { ArrowRight } from 'lucide-react';
import type { Media } from '@/content/types';
import { StableT } from '@/components/ui/StableT';
import { getT } from '@/i18n/server';

/**
 * The festival in photographs. Desktop: the text beside a calm 2×2 grid (the hero already
 * shows the first two frames, so the grid starts at the third). Smaller screens: a swipe row.
 * No scroll-jacking: the page scrolls like any other page.
 */
export function StageGallery({ images, title, text, href }: { images: Media[]; title: string; text: string; href: string }) {
  const t = getT();
  const grid = images.length > 4 ? images.slice(2, 6) : images.slice(0, 4);

  return (
    <section aria-labelledby="stage-title" className="section overflow-hidden border-t border-line">
      <div className="wrap grid-12 gap-y-10">
        <div className="col-span-4 md:col-span-8 lg:col-span-4 lg:self-center">
          <p className="text-body-sm font-medium text-ocean">{t.home.stageEyebrow}</p>
          <h2 id="stage-title" className="mt-4 text-h2 tracking-display">{title}</h2>
          <p className="mt-5 max-w-[40ch] text-body text-ink-soft">{text}</p>
          <Link href={href} className="btn btn-secondary mt-8 px-6">
            <StableT k="home.stageCta" />
            <ArrowRight size={18} aria-hidden className="btn-icon" />
          </Link>
        </div>

        <ul className="hidden gap-4 lg:col-span-8 lg:grid lg:grid-cols-2">
          {grid.map((img) => (
            <li key={img.src} className="kd-photo img-zoom relative aspect-[4/3] overflow-hidden rounded-lg bg-ice">
              <Image src={img.src} alt={img.alt} fill loading="lazy" sizes="(min-width: 1440px) 420px, 30vw" className="object-cover" style={{ objectPosition: img.focus }} />
            </li>
          ))}
        </ul>
      </div>

      <ul
        className="no-scrollbar mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-pl-[var(--gutter)] px-[var(--gutter)] pb-2 lg:hidden"
        tabIndex={0}
        aria-label={t.home.stageSwipe}
      >
        {images.map((img) => (
          <li key={img.src} className="relative aspect-[4/3] w-[78vw] shrink-0 snap-start overflow-hidden rounded-lg bg-ice sm:w-[46vw]">
            <Image src={img.src} alt={img.alt} fill loading="lazy" sizes="(min-width: 600px) 46vw, 78vw" className="object-cover" style={{ objectPosition: img.focus }} />
          </li>
        ))}
      </ul>
    </section>
  );
}
