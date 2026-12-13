'use client';

import { motion } from 'motion/react';
import { useMotionOK } from '@/components/a11y/A11yProvider';
import { cx } from '@/lib/format';

/**
 * Signature graphic of the "Blue Horizon" identity: people as nodes, conversations as
 * the curves between them, and small signals travelling along those curves.
 * Abstract only: it never depicts a sign of Azerbaijani Sign Language.
 * Decorative (aria-hidden, hidden in readable mode). Under reduced motion it is drawn still.
 */

type Variant = 'hero' | 'band' | 'corner';

const fields: Record<Variant, { box: string; nodes: [number, number, number][]; links: [number, number, string][] }> = {
  // 1200 x 800: a wide constellation that leans to the right half
  hero: {
    box: '0 0 1200 800',
    nodes: [
      [520, 150, 5], [700, 90, 3.5], [880, 190, 6], [1080, 120, 4], [620, 360, 4],
      [800, 430, 7], [1010, 360, 4.5], [1150, 470, 3.5], [560, 610, 5], [760, 690, 4], [960, 620, 5.5], [1120, 720, 3.5],
    ],
    links: [
      [0, 2, 'C 640 60 760 260'], [1, 2, ''], [2, 3, 'C 960 120 1000 90'], [0, 4, ''], [2, 5, 'C 920 280 760 330'],
      [4, 5, 'C 680 450 740 360'], [5, 6, 'C 880 470 930 330'], [6, 7, ''], [3, 6, ''], [4, 8, 'C 520 470 640 520'],
      [5, 9, ''], [8, 9, 'C 620 700 700 600'], [9, 10, 'C 840 760 900 560'], [6, 10, ''], [10, 11, ''],
    ],
  },
  // 1200 x 300: a horizon of nodes for bands and the footer
  band: {
    box: '0 0 1200 300',
    nodes: [[40, 210, 4], [220, 120, 6], [400, 190, 4], [590, 90, 5], [780, 170, 7], [960, 80, 4], [1150, 150, 5]],
    links: [[0, 1, 'C 100 140 160 110'], [1, 2, ''], [2, 3, 'C 470 230 520 80'], [3, 4, ''], [4, 5, 'C 860 220 900 60'], [5, 6, ''], [1, 3, 'C 330 40 480 40']],
  },
  // 600 x 400: a small cluster for page openings
  corner: {
    box: '0 0 600 400',
    nodes: [[80, 300, 4], [230, 170, 6], [390, 260, 4], [520, 110, 5], [330, 60, 3.5]],
    links: [[0, 1, 'C 120 200 170 160'], [1, 2, ''], [2, 3, 'C 460 260 480 120'], [1, 4, ''], [4, 3, 'C 420 30 480 60']],
  },
};

function linkPath(a: [number, number, number], b: [number, number, number], curve: string) {
  if (curve) return `M ${a[0]} ${a[1]} ${curve} ${b[0]} ${b[1]}`;
  const mx = (a[0] + b[0]) / 2;
  return `M ${a[0]} ${a[1]} C ${mx} ${a[1]} ${mx} ${b[1]} ${b[0]} ${b[1]}`;
}

export function SignalField({
  variant = 'hero',
  className,
  tone = 'dark',
  delay = 0.2,
}: {
  variant?: Variant;
  className?: string;
  /** dark: drawn on navy grounds; light: drawn on ice and cloud grounds */
  tone?: 'dark' | 'light';
  delay?: number;
}) {
  const ok = useMotionOK();
  const f = fields[variant];
  const line = tone === 'dark' ? 'rgb(var(--c-sky) / 0.32)' : 'rgb(var(--c-ocean) / 0.28)';
  const node = tone === 'dark' ? 'rgb(var(--c-sky))' : 'rgb(var(--c-ocean))';
  const pulse = tone === 'dark' ? 'rgb(var(--c-sky))' : 'rgb(var(--c-electric))';
  // Every third link carries a travelling signal
  const pulsed = f.links.filter((_, i) => i % 3 === 0);

  return (
    <div aria-hidden data-decorative className={cx('pointer-events-none', className)}>
      <svg viewBox={f.box} fill="none" className="h-full w-full overflow-visible" preserveAspectRatio="xMidYMid meet">
        {f.links.map(([a, b, curve], i) => {
          const d = linkPath(f.nodes[a], f.nodes[b], curve);
          return ok ? (
            <motion.path
              key={i}
              d={d}
              stroke={line}
              strokeWidth={1.5}
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.6, delay: delay + i * 0.07, ease: [0.65, 0, 0.35, 1] }}
            />
          ) : (
            <path key={i} d={d} stroke={line} strokeWidth={1.5} strokeLinecap="round" />
          );
        })}
        {ok &&
          pulsed.map(([a, b, curve], i) => (
            <circle
              key={`p${i}`}
              r={3}
              fill={pulse}
              className="kd-signal"
              style={{ offsetPath: `path('${linkPath(f.nodes[a], f.nodes[b], curve)}')`, animationDelay: `${delay + 1.4 + i * 0.9}s` } as React.CSSProperties}
            />
          ))}
        {f.nodes.map(([x, y, r], i) =>
          ok ? (
            <motion.g key={`n${i}`} initial={{ opacity: 0, scale: 0.4 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6, delay: delay + 0.4 + i * 0.06 }} style={{ transformOrigin: `${x}px ${y}px` }}>
              <circle cx={x} cy={y} r={r * 2.6} fill={node} opacity={0.12} />
              <circle cx={x} cy={y} r={r} fill={node} />
            </motion.g>
          ) : (
            <g key={`n${i}`}>
              <circle cx={x} cy={y} r={r * 2.6} fill={node} opacity={0.12} />
              <circle cx={x} cy={y} r={r} fill={node} />
            </g>
          ),
        )}
      </svg>
    </div>
  );
}
