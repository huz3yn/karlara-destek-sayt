'use client';

import Image from 'next/image';
import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { Media } from '@/content/types';
import { useT } from '@/i18n/client';
import { cx } from '@/lib/format';

/** Editorial grid with a keyboard-friendly lightbox (Esc, arrow keys, focus returns to the thumbnail). */
export function Gallery({ images, title: titleProp }: { images: Media[]; title?: string }) {
  const t = useT();
  const title = titleProp ?? t.common.gallery;
  const [index, setIndex] = useState<number | null>(null);
  const thumbs = useRef<(HTMLButtonElement | null)[]>([]);
  const closeRef = useRef<HTMLButtonElement>(null);

  const close = useCallback(() => {
    setIndex((i) => {
      if (i !== null) setTimeout(() => thumbs.current[i]?.focus(), 0);
      return null;
    });
  }, []);
  const step = useCallback((d: number) => setIndex((i) => (i === null ? i : (i + d + images.length) % images.length)), [images.length]);

  useEffect(() => {
    if (index === null) return;
    closeRef.current?.focus();
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowRight') step(1);
      if (e.key === 'ArrowLeft') step(-1);
      if (e.key === 'Tab') {
        const nodes = Array.from(document.querySelectorAll<HTMLElement>('#kd-lightbox button'));
        const i = nodes.indexOf(document.activeElement as HTMLElement);
        if (e.shiftKey && i <= 0) { e.preventDefault(); nodes[nodes.length - 1]?.focus(); }
        else if (!e.shiftKey && i === nodes.length - 1) { e.preventDefault(); nodes[0]?.focus(); }
      }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener('keydown', onKey);
    };
  }, [index, close, step]);

  if (!images.length) return null;
  const current = index !== null ? images[index] : null;

  return (
    <>
      <ul className="grid grid-cols-2 gap-3 md:grid-cols-6 md:gap-4">
        {images.map((img, i) => (
          <li key={img.src} className={cx(i % 5 === 0 ? 'col-span-2 md:col-span-4' : 'col-span-1 md:col-span-2', i % 5 === 1 && 'md:row-span-2')}>
            <button
              ref={(el) => { thumbs.current[i] = el; }}
              type="button"
              onClick={() => setIndex(i)}
              className="img-zoom group relative block h-full min-h-[160px] w-full overflow-hidden rounded-lg bg-ice"
              aria-label={`${img.alt}. ${t.common.enlarge}`}
            >
              <Image src={img.src} alt="" fill sizes="(min-width: 820px) 40vw, 50vw" className="object-cover" style={{ objectPosition: img.focus }} />
            </button>
          </li>
        ))}
      </ul>

      <AnimatePresence>
        {current && (
          <motion.div
            id="kd-lightbox"
            role="dialog"
            aria-modal="true"
            aria-label={title}
            className="fixed inset-0 z-[80] flex flex-col bg-navy/95 p-4 backdrop-blur md:p-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={(e) => { if (e.target === e.currentTarget) close(); }}
          >
            <div className="flex items-center justify-between text-white">
              <p className="text-body-sm" aria-live="polite">{(index ?? 0) + 1} / {images.length}</p>
              <button ref={closeRef} type="button" onClick={close} className="grid h-12 w-12 place-items-center rounded-pill bg-white/10 hover:bg-white/20" aria-label={t.common.close}>
                <X size={22} aria-hidden />
              </button>
            </div>
            <div className="relative my-4 flex-1" onClick={(e) => { if (e.target === e.currentTarget) close(); }}>
              <AnimatePresence mode="wait">
                <motion.div key={current.src} className="absolute inset-0" initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
                  <Image src={current.src} alt={current.alt} fill sizes="100vw" className="object-contain" />
                </motion.div>
              </AnimatePresence>
            </div>
            <div className="flex items-center justify-between gap-4 text-white">
              <button type="button" onClick={() => step(-1)} className="grid h-12 w-12 place-items-center rounded-pill bg-white/10 hover:bg-white/20" aria-label={t.common.previous}>
                <ChevronLeft size={22} aria-hidden />
              </button>
              <p className="max-w-[60ch] text-center text-body-sm text-sky">{current.alt}</p>
              <button type="button" onClick={() => step(1)} className="grid h-12 w-12 place-items-center rounded-pill bg-white/10 hover:bg-white/20" aria-label={t.common.next}>
                <ChevronRight size={22} aria-hidden />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
