'use client';

/**
 * Smooth wheel scrolling, the same as chevirapp.com: Lenis 1.3.26 with its default settings (lerp 0.1,
 * smooth wheel, native touch scrolling on phones). Off when the visitor asks for reduced motion (system
 * setting or the accessibility toolbar). Scrollable panels inside the page carry data-lenis-prevent, so
 * the wheel scrolls them natively (mobile menu, accessibility panel). In-page links marked data-smooth
 * glide there through Lenis; the skip link and form error links keep the browser's jump, which also moves focus.
 */
import { useEffect } from 'react';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import { useMotionOK } from '@/components/a11y/A11yProvider';

export function SmoothScroll() {
  const motion = useMotionOK();
  useEffect(() => {
    if (!motion) return;
    // Touch screens scroll natively anyway (Lenis leaves touch alone); skip its per-frame loop there
    if (window.matchMedia('(hover: none) and (pointer: coarse)').matches) return;
    const lenis = new Lenis({ autoRaf: true });
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.('a[data-smooth][href^="#"]');
      const target = a && document.querySelector(a.getAttribute('href')!);
      if (!(target instanceof HTMLElement)) return;
      e.preventDefault();
      // Lenis already keeps the page's scroll-padding-top (the header's height) clear
      lenis.scrollTo(target, { onComplete: () => target.focus({ preventScroll: true }) });
    };
    document.addEventListener('click', onClick);
    return () => {
      document.removeEventListener('click', onClick);
      lenis.destroy();
    };
  }, [motion]);
  return null;
}
