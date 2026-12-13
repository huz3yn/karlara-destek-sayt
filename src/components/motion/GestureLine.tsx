'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { useMotionOK } from '@/components/a11y/A11yProvider';
import { gesturePaths, type GestureName } from './gestures';

type Props = {
  name?: GestureName;
  className?: string;
  /** Tie drawing progress to scroll instead of playing once */
  scrub?: boolean;
  delay?: number;
  duration?: number;
  strokeWidth?: number;
  /** Show the travelling fingertip dot */
  tip?: boolean;
  color?: string;
  tipColor?: string;
};

/** Decorative. Hidden from assistive technology and from readable mode. */
export function GestureLine({
  name = 'sweep',
  className,
  scrub = false,
  delay = 0,
  duration = 2.2,
  strokeWidth = 2,
  tip = true,
  color = 'currentColor',
  tipColor = 'rgb(var(--c-electric))',
}: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const ok = useMotionOK();
  const d = gesturePaths[name];
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 90%', 'end 30%'] });
  const progress = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const tipDistance = useTransform(progress, (v) => `${v * 100}%`);

  if (!ok) {
    return (
      <div ref={ref} className={className} aria-hidden data-decorative>
        <svg viewBox="0 0 400 200" fill="none" className="h-full w-full">
          <path d={d} stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
        </svg>
      </div>
    );
  }

  return (
    <div ref={ref} className={className} aria-hidden data-decorative>
      <svg viewBox="0 0 400 200" fill="none" className="h-full w-full">
        <motion.path
          d={d}
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          {...(scrub
            ? { style: { pathLength: progress } }
            : {
                initial: { pathLength: 0, opacity: 0 },
                whileInView: { pathLength: 1, opacity: 1 },
                viewport: { once: true, margin: '0px 0px -10% 0px' },
                transition: { pathLength: { duration, delay, ease: [0.65, 0, 0.35, 1] }, opacity: { duration: 0.2, delay } },
              })}
        />
        {tip && (
          <motion.circle
            r={strokeWidth * 2.6}
            fill={tipColor}
            style={{ offsetPath: `path('${d}')`, offsetRotate: '0deg', ...(scrub ? { offsetDistance: tipDistance } : {}) } as React.CSSProperties}
            {...(scrub
              ? {}
              : {
                  initial: { offsetDistance: '0%', opacity: 0 },
                  whileInView: { offsetDistance: '100%', opacity: 1 },
                  viewport: { once: true, margin: '0px 0px -10% 0px' },
                  transition: { offsetDistance: { duration, delay, ease: [0.65, 0, 0.35, 1] }, opacity: { duration: 0.2, delay } },
                })}
          />
        )}
      </svg>
    </div>
  );
}
