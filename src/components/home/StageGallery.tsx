'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import type { Media } from '@/content/types';
import { useMotionOK } from '@/components/a11y/A11yProvider';
import { useMediaQuery } from '@/lib/hooks';
import { cx } from '@/lib/format';

const shapes = ['aspect-[4/5] h-[62vh]', 'aspect-[3/2] h-[46vh] self-end', 'aspect-[1/1] h-[54vh]', 'aspect-[3/2] h-[50vh] self-start', 'aspect-[4/5] h-[58vh] self-end', 'aspect-[16/10] h-[44vh]'];

/**
 * Horizontal storytelling: on desktop the section pins and vertical scroll moves the
 * stage sideways. Phones, tablets and reduced motion get a native swipe row instead.
 */
export function StageGallery({ images, title, text, href }: { images: Media[]; title: string; text: string; href: string }) {
  const ok = useMotionOK();
  const wide = useMediaQuery('(min-width: 1080px)');
  const pinned = ok && wide;
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [distance, setDistance] = useState(0);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end end'] });
  const x = useTransform(scrollYProgress, [0.05, 0.95], [0, -distance]);

  useEffect(() => {
    if (!pinned || !trackRef.current) return;
    const measure = () => setDistance(Math.max(0, (trackRef.current?.scrollWidth ?? 0) - window.innerWidth));
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(trackRef.current);
    window.addEventListener('resize', measure);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, [pinned]);

  const intro = (
    <div className="flex w-[min(80vw,30rem)] shrink-0 flex-col justify-center pr-6 lg:w-[34vw] lg:pr-16">
      <p className="text-body-sm font-medium text-petrol">Səhnədə</p>
      <h2 id="stage-title" className="mt-4 text-h2 tracking-display">{title}</h2>
      <p className="mt-6 max-w-[40ch] text-body text-ink-soft">{text}</p>
      <Link href={href} className="btn btn-secondary mt-8 self-start px-6">
        Fotoreportaj
        <ArrowRight size={18} aria-hidden className="btn-icon" />
      </Link>
    </div>
  );

  const frames = images.map((img, i) => (
    <figure key={img.src} className={cx('relative shrink-0 overflow-hidden rounded-[24px] bg-mint', pinned ? shapes[i % shapes.length] : 'aspect-[4/3] w-[78vw] snap-start sm:w-[52vw]')}>
      <Image src={img.src} alt={img.alt} fill sizes={pinned ? '50vw' : '80vw'} className="object-cover" style={{ objectPosition: img.focus }} />
    </figure>
  ));

  if (!pinned) {
    return (
      <section ref={sectionRef} aria-labelledby="stage-title" className="section overflow-hidden">
        <div className="wrap">{intro}</div>
        <div className="no-scrollbar mt-12 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-pl-[var(--gutter)] px-[var(--gutter)] pb-2" tabIndex={0} aria-label="Festival fotoşəkilləri, sürüşdürün">
          {frames}
        </div>
      </section>
    );
  }

  return (
    <section ref={sectionRef} aria-labelledby="stage-title" className="relative" style={{ height: `calc(100vh + ${distance}px)` }}>
      <div className="sticky top-0 flex h-screen items-center overflow-hidden">
        <motion.div ref={trackRef} style={{ x }} className="flex h-[70vh] items-center gap-8 pl-[max(var(--gutter),calc((100vw-1440px)/2+var(--gutter)))] pr-[10vw] will-change-transform">
          {intro}
          {frames}
        </motion.div>
      </div>
    </section>
  );
}
