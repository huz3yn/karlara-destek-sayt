'use client';

import { useEffect, useRef, useState } from 'react';
import { SealLoader } from '@/components/motion/SealLoader';

const MIN_VISIBLE = 700; // once seen, stay long enough to read as intended rather than flicker
const CAP = 6000; // never hold the site back for longer than this

/**
 * First-load screen. It is in the server HTML but stays invisible for 450 ms (CSS), so it only
 * appears when the page really is slow to be ready (window load event and web fonts).
 * If loading finishes before it appeared, it is removed without ever being seen.
 */
export function BootLoader() {
  const [phase, setPhase] = useState<'wait' | 'done' | 'gone'>('wait');
  const shownAt = useRef<number | null>(null);

  useEffect(() => {
    let cancelled = false;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const loaded = document.readyState === 'complete' ? Promise.resolve() : new Promise<void>((r) => window.addEventListener('load', () => r(), { once: true }));
    const ready = Promise.race([Promise.all([loaded, document.fonts?.ready]), new Promise((r) => setTimeout(r, CAP))]);
    ready.then(() => {
      if (cancelled) return;
      if (shownAt.current === null) return setPhase('gone');
      timer = setTimeout(() => setPhase('done'), Math.max(0, shownAt.current + MIN_VISIBLE - performance.now()));
    });
    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, []);

  useEffect(() => {
    if (phase !== 'done') return;
    const id = setTimeout(() => setPhase('gone'), 1500); // after the closing animation (0.55 s + 0.9 s)
    return () => clearTimeout(id);
  }, [phase]);

  if (phase === 'gone') return null;
  return (
    <div
      onAnimationStart={(e) => {
        if (e.animationName === 'kd-seal-in' && shownAt.current === null) shownAt.current = performance.now();
      }}
    >
      <SealLoader done={phase === 'done'} />
    </div>
  );
}
