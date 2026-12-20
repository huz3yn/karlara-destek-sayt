'use client';

/** DESIGN SAMPLE helper (/numune-rehberlik): a horizontal snap row with previous/next buttons.
 *  data-lenis-prevent-horizontal: the row scrolls sideways natively, a vertical wheel still scrolls the page
 *  (plain data-lenis-prevent stopped the page while the pointer was over the row). */
import { useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export function ScrollRow({ children, prev, next, className = '' }: { children: React.ReactNode; prev: string; next: string; className?: string }) {
  const ref = useRef<HTMLUListElement>(null);
  const go = (d: number) => {
    const el = ref.current;
    if (!el) return;
    const card = el.firstElementChild as HTMLElement | null;
    el.scrollBy({ left: d * ((card?.offsetWidth ?? 280) + 24), behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  };
  return (
    <div className="relative">
      <ul ref={ref} data-lenis-prevent-horizontal className={`kd-person-row flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4 ${className}`}>{children}</ul>
      <div className="mt-4 flex justify-end gap-2">
        <button type="button" onClick={() => go(-1)} aria-label={prev} className="kd-chip grid h-12 w-12 place-items-center rounded-full bg-white text-navy"><ChevronLeft size={22} aria-hidden /></button>
        <button type="button" onClick={() => go(1)} aria-label={next} className="kd-chip grid h-12 w-12 place-items-center rounded-full bg-white text-navy"><ChevronRight size={22} aria-hidden /></button>
      </div>
    </div>
  );
}
