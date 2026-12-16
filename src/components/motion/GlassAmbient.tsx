'use client';

import { useEffect } from 'react';
import { NavLens } from './NavLens';

/**
 * Liquid glass (in SiteShell, every page). Renders the ambient light behind the page and the nav lens
 * (globals.css, "Liquid glass"). Also:
 * - light: on a fine pointer, the glass under the cursor gets a highlight where the pointer is and tilts
 *   slightly towards it (CSS variables --mx, --my, --rx, --ry; transform only). Off with reduced motion.
 */
// Not the header: its variables are inherited by the whole header, so every pointer move restyled it
// and repainted the blurred capsule under the nav lens (stutter while hovering the nav).
const TARGETS = '.kd-tile, .kd-news, .kd-window, .btn, .kd-hero-pane';

export function GlassAmbient() {
  useEffect(() => {
    const root = document.documentElement;

    const fine = window.matchMedia('(hover: hover) and (pointer: fine)');
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!fine.matches || reduce.matches || root.dataset.motion === 'reduce') return;

    let frame = 0;
    let last: HTMLElement | null = null;
    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const el = (e.target as Element | null)?.closest<HTMLElement>(TARGETS) ?? null;
        if (last && last !== el) {
          last.style.removeProperty('--rx');
          last.style.removeProperty('--ry');
        }
        last = el;
        if (!el) return;
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width;
        const y = (e.clientY - r.top) / r.height;
        el.style.setProperty('--mx', `${(x * 100).toFixed(1)}%`);
        el.style.setProperty('--my', `${(y * 100).toFixed(1)}%`);
        if (el.classList.contains('kd-tile') || el.classList.contains('kd-news')) {
          el.style.setProperty('--rx', `${((0.5 - y) * 5).toFixed(2)}deg`);
          el.style.setProperty('--ry', `${((x - 0.5) * 6).toFixed(2)}deg`);
        }
      });
    };
    document.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      document.removeEventListener('pointermove', onMove);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <>
      <NavLens />
      <div aria-hidden data-decorative className="kd-ambient pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <span className="kd-ambient-blob kd-ambient-a" />
        <span className="kd-ambient-blob kd-ambient-b" />
        <span className="kd-ambient-blob kd-ambient-c" />
        <span className="kd-ambient-blob kd-ambient-d" />
      </div>
    </>
  );
}
