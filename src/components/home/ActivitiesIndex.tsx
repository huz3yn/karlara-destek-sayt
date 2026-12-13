'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useRef, useState } from 'react';
import { AnimatePresence, motion, useMotionValue, useSpring } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import type { Activity } from '@/content/types';
import { useMotionOK } from '@/components/a11y/A11yProvider';
import { useFinePointer } from '@/lib/hooks';
import { cx } from '@/lib/format';

/**
 * An index, not a card grid. On desktop the row's photograph follows the cursor
 * (the custom-cursor moment of the page); on touch and keyboard the photo sits in the row.
 */
export function ActivitiesIndex({ activities, headingLevel = 3 }: { activities: Activity[]; headingLevel?: 2 | 3 }) {
  const ok = useMotionOK();
  const fine = useFinePointer();
  const follow = ok && fine;
  const listRef = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState<number | null>(null);
  const x = useSpring(useMotionValue(0), { stiffness: 180, damping: 22, mass: 0.5 });
  const y = useSpring(useMotionValue(0), { stiffness: 180, damping: 22, mass: 0.5 });
  const H = headingLevel === 2 ? 'h2' : 'h3';

  return (
    <div className="relative">
      <ul
        ref={listRef}
        className="relative border-t border-ink/15"
        onPointerMove={(e) => {
          if (!follow || !listRef.current) return;
          const r = listRef.current.getBoundingClientRect();
          x.set(e.clientX - r.left);
          y.set(e.clientY - r.top);
        }}
        onPointerLeave={() => setActive(null)}
      >
        {activities.map((a, i) => (
          <li key={a.slug} className="group relative border-b border-ink/15" onPointerEnter={() => setActive(i)}>
            <Link
              href={`/fealiyyetimiz/${a.slug}`}
              className="grid grid-cols-[1fr_auto] items-center gap-x-6 gap-y-3 py-8 md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)_auto] md:py-10"
              onFocus={() => setActive(i)}
              onBlur={() => setActive(null)}
            >
              <H className="font-display font-semibold text-[clamp(2rem,1.2rem+3vw,4rem)] leading-none tracking-display transition-transform duration-500 ease-out md:group-hover:translate-x-3">
                {a.title}
              </H>
              <p className="col-span-2 row-start-2 max-w-[46ch] text-body text-ink-soft md:col-span-1 md:row-start-auto">{a.summary}</p>
              <span
                className={cx(
                  'col-start-2 row-start-1 grid h-12 w-12 place-items-center rounded-pill border transition-[background-color,border-color,color,transform] duration-500 ease-out md:col-start-auto md:row-start-auto',
                  'border-ink/20 text-ocean group-hover:rotate-45 group-hover:border-ocean group-hover:bg-ocean group-hover:text-white',
                )}
                aria-hidden
              >
                <ArrowUpRight size={20} />
              </span>
              {!follow && (
                <span className="relative col-span-2 row-start-3 mt-2 block aspect-[16/9] overflow-hidden rounded-lg bg-ice md:hidden">
                  <Image src={a.cover.src} alt="" fill sizes="100vw" className="object-cover" style={{ objectPosition: a.cover.focus }} />
                </span>
              )}
            </Link>
          </li>
        ))}
      </ul>

      {follow && (
        <motion.div aria-hidden data-decorative className="pointer-events-none absolute left-0 top-0 z-10" style={{ x, y }}>
          <AnimatePresence>
            {active !== null && (
              <motion.div
                key={activities[active].slug}
                className="relative -ml-[170px] -mt-[120px] h-[240px] w-[340px] overflow-hidden rounded-[24px] shadow-lift"
                initial={{ opacity: 0, scale: 0.85, rotate: -4 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              >
                <Image src={activities[active].cover.src} alt="" fill sizes="340px" className="object-cover" style={{ objectPosition: activities[active].cover.focus }} />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </div>
  );
}
