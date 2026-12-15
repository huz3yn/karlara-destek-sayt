'use client';

import { useId, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Plus } from 'lucide-react';
import type { FaqItem } from '@/content/types';
import { cx } from '@/lib/format';
import { useMotionOK } from '@/components/a11y/A11yProvider';
import { useT } from '@/i18n/client';

export function Accordion({ items, headingLevel = 3 }: { items: FaqItem[]; headingLevel?: 2 | 3 }) {
  const t = useT();
  const [open, setOpen] = useState<number | null>(0);
  const base = useId();
  const motionOK = useMotionOK();
  const buttonRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const H = (headingLevel === 2 ? 'h2' : 'h3') as 'h2' | 'h3';

  const onKeyDown = (e: React.KeyboardEvent, i: number) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      buttonRefs.current[(i + 1) % items.length]?.focus();
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      buttonRefs.current[(i - 1 + items.length) % items.length]?.focus();
    } else if (e.key === 'Home') {
      e.preventDefault();
      buttonRefs.current[0]?.focus();
    } else if (e.key === 'End') {
      e.preventDefault();
      buttonRefs.current[items.length - 1]?.focus();
    }
  };

  return (
    <div className="border-t border-line">
      {items.map((item, i) => {
        const expanded = open === i;
        const btnId = `${base}-b${i}`;
        const panelId = `${base}-p${i}`;
        return (
          <div key={item.q} className="border-b border-line">
            <H className="font-sans text-body font-semibold tracking-normal">
              <button
                ref={(el) => {
                  buttonRefs.current[i] = el;
                }}
                id={btnId}
                type="button"
                aria-expanded={expanded}
                aria-controls={panelId}
                onClick={() => setOpen(expanded ? null : i)}
                onKeyDown={(e) => onKeyDown(e, i)}
                className="group flex min-h-[68px] w-full items-center justify-between gap-6 py-4 text-left text-h4 font-medium text-ink"
              >
                <span className="font-display font-semibold transition-colors group-hover:text-ocean">{item.q}</span>
                <span
                  aria-hidden
                  className={cx(
                    'grid h-10 w-10 shrink-0 place-items-center rounded-pill border transition-[transform,background-color,border-color] duration-500 ease-out',
                    expanded ? 'rotate-45 border-ocean bg-ocean text-white' : 'border-line-strong text-ocean group-hover:border-ocean',
                  )}
                >
                  <Plus size={18} />
                </span>
              </button>
            </H>
            <AnimatePresence initial={false}>
              {expanded && (
                <motion.div
                  id={panelId}
                  role="region"
                  aria-labelledby={btnId}
                  initial={motionOK ? { height: 0, opacity: 0 } : { height: 'auto', opacity: 1 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={motionOK ? { height: 0, opacity: 0 } : { opacity: 0 }}
                  transition={{ duration: motionOK ? 0.4 : 0.01, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <div className="max-w-prose pb-7 pr-14 text-body text-ink-soft">
                    <p>{item.a}</p>
                    {item.sources && item.sources.length > 0 && (
                      <p className="mt-3 text-body-sm">
                        {t.common.source}:{' '}
                        {item.sources.map((s, si) => (
                          <span key={s.url}>
                            {si > 0 && ', '}
                            <a href={s.url} target="_blank" rel="noopener noreferrer" className="link">
                              {s.label}
                              <span className="sr-only"> {t.common.newWindow}</span>
                            </a>
                          </span>
                        ))}
                      </p>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
