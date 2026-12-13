'use client';

import { useRef } from 'react';
import Link from 'next/link';
import { motion, useScroll, useTransform, type MotionValue } from 'motion/react';
import { useMotionOK } from '@/components/a11y/A11yProvider';
import { ReviewNote } from '@/components/ui/ReviewNote';
import { site } from '@/content/site';

function Word({ word, progress, range }: { word: string; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.18, 1]);
  return <motion.span style={{ opacity }}>{word} </motion.span>;
}

/** Type-led moment: the statement lights up word by word as it passes through the viewport. */
export function MissionStatement() {
  const ref = useRef<HTMLParagraphElement>(null);
  const ok = useMotionOK();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 85%', 'end 45%'] });
  const words = site.narrative.split(' ');

  return (
    <section id="missiya" aria-labelledby="missiya-title" className="section relative">
      <div className="wrap">
        <div className="grid-12 gap-y-8">
          <div className="col-span-4 md:col-span-2">
            <h2 id="missiya-title" className="kicker font-sans">Missiyamız</h2>
            <div className="mt-3"><ReviewNote status="needs-approval" text="Mətn təsdiq gözləyir" /></div>
          </div>
          <div className="col-span-4 md:col-span-6 lg:col-span-10">
            <p ref={ref} className="font-display font-semibold text-[clamp(1.75rem,1rem+2.6vw,3.6rem)] leading-[1.12] tracking-tightish text-ink">
              {ok ? words.map((w, i) => <Word key={i} word={w} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]} />) : site.narrative}
            </p>
            <p className="mt-10 max-w-[52ch] text-lead text-ink-soft">
              Birliyin rəsmi məqsədi: <strong className="font-semibold text-ink">{site.mission.toLowerCase()}</strong>.{' '}
              <Link href="/haqqimizda" className="link">Birlik haqqında daha çox</Link>
            </p>
          </div>
        </div>

        <ul className="mt-20 grid grid-cols-1 border-t border-line sm:grid-cols-2 lg:grid-cols-5">
          {site.values.map((v) => (
            <li key={v.title} className="border-b border-line py-7 sm:pr-8 lg:border-b-0 lg:border-r lg:px-6 lg:first:pl-0 lg:last:border-r-0">
              <h3 className="font-display font-semibold text-h4">{v.title}</h3>
              <p className="mt-3 text-body-sm text-ink-soft">{v.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
