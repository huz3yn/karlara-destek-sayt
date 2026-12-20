'use client';

/**
 * A carousel that centres one card (the leadership carousel, used by TeamCarousel). Each
 * item gets --d, its distance from the centre (0 centred, 1 one card away or more); CSS scales and fades by
 * it (transform and opacity only). Arrows move one card and switch off at either end; the row itself takes
 * keyboard focus, so the arrow keys scroll it; a vertical wheel still scrolls the page.
 *
 * The card nearest the centre gets data-active (full-colour photo, see globals.css); clicking another card
 * brings it to the centre. Between the arrows a counter shows "3 / 8". A mouse can drag the row (touch and
 * trackpads scroll it natively); on release it settles on the nearest card, and the click that ends a drag
 * is swallowed so it does not open a link or pick a card.
 *
 * Centring the first and last card leaves an empty band beside them. From lg up, `lead` (the heading) sits
 * in the band left of the first card and `end` (a closing action) in the band right of the last; each fades
 * out as soon as the cards move into its band. Below lg the bands are narrow: `lead` stands above the row
 * and `end` is not shown. The row's edges fade into the page instead of being cut.
 */
import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

type Props = { children: React.ReactNode; prev: string; next: string; labelledBy?: string; lead?: React.ReactNode; end?: React.ReactNode };

export function CenterRow({ children, prev, next, labelledBy, lead, end }: Props) {
  const ref = useRef<HTMLUListElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });
  const [active, setActive] = useState(0);
  const [count, setCount] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const mid = el.scrollLeft + el.clientWidth / 2;
      const items = Array.from(el.children) as HTMLElement[];
      let best = 0;
      let bestD = Infinity;
      items.forEach((li, i) => {
        const dist = Math.abs(li.offsetLeft + li.offsetWidth / 2 - mid);
        li.style.setProperty('--d', Math.min(1, dist / (li.offsetWidth + 24)).toFixed(3));
        if (dist < bestD) { bestD = dist; best = i; }
      });
      items.forEach((li, i) => li.toggleAttribute('data-active', i === best));
      setActive(best);
      setCount(items.length);
      const start = el.scrollLeft <= 2;
      const end = el.scrollLeft + el.clientWidth >= el.scrollWidth - 2;
      setEdge((e) => (e.start === start && e.end === end ? e : { start, end }));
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
  const drag = useRef<{ x: number; left: number; moved: boolean } | null>(null);
  const smooth = () => (matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth') as ScrollBehavior;
  const onPointerDown = (e: React.PointerEvent<HTMLUListElement>) => {
    if (e.pointerType !== 'mouse' || e.button !== 0 || !ref.current) return;
    drag.current = { x: e.clientX, left: ref.current.scrollLeft, moved: false };
  };
  const onPointerMove = (e: React.PointerEvent<HTMLUListElement>) => {
    const el = ref.current;
    const d = drag.current;
    if (!el || !d) return;
    const dx = e.clientX - d.x;
    if (!d.moved && Math.abs(dx) < 6) return;
    if (!d.moved) { d.moved = true; el.setAttribute('data-dragging', ''); el.setPointerCapture(e.pointerId); }
    el.scrollLeft = d.left - dx;
  };
  const onPointerUp = () => {
    const el = ref.current;
    const d = drag.current;
    if (!el || !d) return;
    if (d.moved) {
      // settle on the card nearest the centre, then hand back to CSS snapping
      const mid = el.scrollLeft + el.clientWidth / 2;
      const items = Array.from(el.children) as HTMLElement[];
      const near = items.reduce((a, b) => (Math.abs(b.offsetLeft + b.offsetWidth / 2 - mid) < Math.abs(a.offsetLeft + a.offsetWidth / 2 - mid) ? b : a));
      el.scrollTo({ left: near.offsetLeft + near.offsetWidth / 2 - el.clientWidth / 2, behavior: smooth() });
      window.setTimeout(() => el.removeAttribute('data-dragging'), 450);
      window.setTimeout(() => { drag.current = null; }, 0);
    } else drag.current = null;
  };
  // a click on a card beside the centre brings it to the centre; links inside cards still work as links
  const onClick = (e: React.MouseEvent<HTMLUListElement>) => {
    if (drag.current?.moved) { e.preventDefault(); e.stopPropagation(); return; }
    const el = ref.current;
    const li = (e.target as HTMLElement).closest('li');
    if (!el || !li || li.parentElement !== el || li.hasAttribute('data-active') || (e.target as HTMLElement).closest('a')) return;
    el.scrollTo({ left: li.offsetLeft + li.offsetWidth / 2 - el.clientWidth / 2, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  };
  const btn = 'kd-chip grid h-12 w-12 place-items-center rounded-full bg-white text-navy transition-opacity disabled:cursor-default disabled:opacity-40';
  return (
    <div className="kd-center relative">
      {lead && (
        <div data-off={!edge.start} className="kd-center-band kd-center-band--lead mb-8 lg:mb-0">
          {lead}
        </div>
      )}
      <ul
        ref={ref}
        tabIndex={0}
        aria-labelledby={labelledBy}
        data-lenis-prevent-horizontal
        onClick={onClick}
        onClickCapture={(e) => { if (drag.current?.moved) { e.preventDefault(); e.stopPropagation(); } }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        onDragStart={(e) => e.preventDefault()}
        className="kd-person-row kd-center-row relative z-10 flex snap-x snap-mandatory gap-6 overflow-x-auto pb-14 pt-6 outline-none focus-visible:ring-2 focus-visible:ring-ocean"
      >
        {children}
      </ul>
      {end && (
        <div data-off={!edge.end} className="kd-center-band kd-center-band--end">
          {end}
        </div>
      )}
      <div className="relative z-10 -mt-4 flex justify-center gap-2">
        <button type="button" onClick={() => go(-1)} disabled={edge.start} aria-label={prev} className={btn}><ChevronLeft size={22} aria-hidden /></button>
        <span aria-hidden className="grid min-w-[4.5rem] place-items-center font-display text-body-sm font-semibold tabular-nums text-ink-soft">
          {count > 0 && <span><span className="text-navy">{active + 1}</span> / {count}</span>}
        </span>
        <button type="button" onClick={() => go(1)} disabled={edge.end} aria-label={next} className={btn}><ChevronRight size={22} aria-hidden /></button>
      </div>
    </div>
  );
}
