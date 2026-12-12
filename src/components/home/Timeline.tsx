'use client';

import { useRef } from 'react';
import { motion, useScroll, useSpring } from 'motion/react';
import type { Milestone } from '@/content/types';
import { useMotionOK } from '@/components/a11y/A11yProvider';
import { cx } from '@/lib/format';

/** Vertical timeline; the rail fills with scroll and each milestone lights up as it is reached. */
export function Timeline({ items, tone = 'dark' }: { items: Milestone[]; tone?: 'dark' | 'light' }) {
  const ref = useRef<HTMLOListElement>(null);
  const ok = useMotionOK();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 70%', 'end 55%'] });
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  const dark = tone === 'dark';

  return (
    <ol ref={ref} className="relative">
      <span aria-hidden className={cx('absolute bottom-2 left-[7px] top-2 w-px', dark ? 'bg-white/15' : 'bg-line')} />
      <motion.span
        aria-hidden
        className="absolute bottom-2 left-[7px] top-2 w-px origin-top bg-amber"
        style={ok ? { scaleY: fill } : undefined}
      />
      {items.map((m, i) => (
        <motion.li
          key={m.date}
          className="relative pb-14 pl-12 last:pb-0"
          {...(ok
            ? { initial: { opacity: 0.35 }, whileInView: { opacity: 1 }, viewport: { margin: '0px 0px -45% 0px' }, transition: { duration: 0.5 } }
            : {})}
        >
          <motion.span
            aria-hidden
            className={cx('absolute left-0 top-1.5 h-[15px] w-[15px] rounded-full border-2', dark ? 'border-amber bg-petrol-900' : 'border-petrol bg-paper')}
            {...(ok
              ? { initial: { scale: 0.6 }, whileInView: { scale: 1, backgroundColor: 'rgb(242,169,59)' }, viewport: { margin: '0px 0px -45% 0px' }, transition: { duration: 0.4 } }
              : {})}
          />
          <p className={cx('text-body-sm font-semibold', dark ? 'text-amber' : 'text-amber-deep')}>
            <time dateTime={m.date}>{m.dateLabel}</time>
          </p>
          <h3 className={cx('mt-2 font-display text-h3', dark ? 'text-white' : 'text-ink')}>{m.title}</h3>
          <p className={cx('mt-3 max-w-[48ch] text-body', dark ? 'text-aqua' : 'text-ink-soft')}>{m.text}</p>
          <a
            href={m.source.url}
            target="_blank"
            rel="noopener noreferrer"
            className={cx('mt-3 inline-flex min-h-[36px] items-center text-body-sm underline underline-offset-4', dark ? 'text-white/70 hover:text-white' : 'text-ink-mute hover:text-petrol')}
          >
            Mənbə: {m.source.label}
            <span className="sr-only"> (yeni pəncərədə açılır)</span>
          </a>
          {i === 0 && <span className="sr-only">Zaman xətti başlanğıcı</span>}
        </motion.li>
      ))}
    </ol>
  );
}
