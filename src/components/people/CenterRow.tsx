'use client';

/**
 * DESIGN SAMPLE helper (/numune-rehberlik): a carousel that centres one card. Each item gets --d, its
 * distance from the centre (0 centred, 1 one card away or more); CSS scales and fades by it (transform and
 * opacity only). Arrows move one card; a vertical wheel still scrolls the page.
 */
import { useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export function CenterRow({ children, prev, next }: { children: React.ReactNode; prev: string; next: string }) {
  const ref = useRef<HTMLUListElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const mid = el.scrollLeft + el.clientWidth / 2;
      for (const li of Array.from(el.children) as HTMLElement[]) {
        const d = Math.min(1, Math.abs(li.offsetLeft + li.offsetWidth / 2 - mid) / (li.offsetWidth + 24));
        li.style.setProperty('--d', d.toFixed(3));
      }
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    el.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => { el.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); cancelAnimationFrame(raf); };
  }, []);
  const go = (dir: number) => {
    const el = ref.current;
    const card = el?.firstElementChild as HTMLElement | null;
    if (!el || !card) return;
    el.scrollBy({ left: dir * (card.offsetWidth + 24), behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  };
  return (
    <div className="relative">
      <ul ref={ref} data-lenis-prevent-horizontal className="kd-person-row kd-center-row flex snap-x snap-mandatory gap-6 overflow-x-auto py-6">{children}</ul>
      <div className="mt-2 flex justify-center gap-2">
        <button type="button" onClick={() => go(-1)} aria-label={prev} className="kd-chip grid h-12 w-12 place-items-center rounded-full bg-white text-navy"><ChevronLeft size={22} aria-hidden /></button>
        <button type="button" onClick={() => go(1)} aria-label={next} className="kd-chip grid h-12 w-12 place-items-center rounded-full bg-white text-navy"><ChevronRight size={22} aria-hidden /></button>
      </div>
    </div>
  );
}
