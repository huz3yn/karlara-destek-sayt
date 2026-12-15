'use client';

import { useRef } from 'react';
import { motion, useScroll, useSpring } from 'motion/react';
import type { Milestone } from '@/content/types';
import { useMotionOK } from '@/components/a11y/A11yProvider';
import { cx } from '@/lib/format';
import { useT } from '@/i18n/client';

/** Vertical timeline; the rail fills with scroll and each milestone lights up as it is reached. */
export function Timeline({ items, tone = 'dark' }: { items: Milestone[]; tone?: 'dark' | 'light' }) {
  const t = useT();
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
        className="absolute bottom-2 left-[7px] top-2 w-[2px] origin-top rounded-pill bg-signal"
        style={ok ? { scaleY: fill } : undefined}
      />
      {items.map((m, i) => (
        <motion.li
          key={m.date}
          className="relative pb-10 pl-12 last:pb-0"
          {...(ok
            ? { initial: { opacity: 0.35 }, whileInView: { opacity: 1 }, viewport: { margin: '0px 0px -45% 0px' }, transition: { duration: 0.5 } }
            : {})}
        >
          <motion.span
            aria-hidden
            className={cx('absolute left-0 top-1.5 h-[15px] w-[15px] rounded-full border-2', dark ? 'border-sky bg-navy' : 'border-ocean bg-cloud')}
            {...(ok
              ? { initial: { scale: 0.6 }, whileInView: { scale: 1, backgroundColor: 'rgb(49,158,208)' }, viewport: { margin: '0px 0px -45% 0px' }, transition: { duration: 0.4 } }
              : {})}
          />
          <p className={cx('text-body-sm font-semibold', dark ? 'text-sky' : 'text-ocean')}>
            <time dateTime={m.date}>{m.dateLabel}</time>
          </p>
          <h3 className={cx('mt-2 font-display font-semibold text-h3', dark ? 'text-white' : 'text-navy')}>{m.title}</h3>
          <p className={cx('mt-3 max-w-[48ch] text-body', dark ? 'text-sky' : 'text-ink-soft')}>{m.text}</p>
          <a
            href={m.source.url}
            target="_blank"
            rel="noopener noreferrer"
            className={cx('mt-3 inline-flex min-h-[36px] items-center text-body-sm underline underline-offset-4', dark ? 'text-white/70 hover:text-white' : 'text-ink-mute hover:text-ocean')}
          >
            {t.common.source}: {m.source.label}
            <span className="sr-only"> {t.common.newWindow}</span>
          </a>
          {i === 0 && <span className="sr-only">{t.common.timelineStart}</span>}
        </motion.li>
      ))}
    </ol>
  );
}
