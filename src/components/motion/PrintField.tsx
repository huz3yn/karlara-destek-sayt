'use client';

import { motion } from 'motion/react';
import { useMotionOK } from '@/components/a11y/A11yProvider';
import { cx } from '@/lib/format';

/**
 * Background graphic of the "Blue Horizon" identity: fine contour lines that read as a
 * fingerprint, a quiet sign that every person is one of a kind. It replaces the earlier
 * node-and-link field. Abstract only: it never depicts a sign of Azerbaijani Sign Language.
 * Decorative (aria-hidden, hidden in readable mode). Under reduced motion the print stays still.
 */

type Variant = 'hero' | 'band' | 'corner';

type Spec = { cx: number; cy: number; rings: number; base: number; step: number };

// One 1600 x 900 canvas, scaled to cover the whole section (slice), so the print fills
// any ground from a wide band to a tall phone screen. Only the whorl centre moves.
const BOX = { w: 1600, h: 900 };
const specs: Record<Variant, Spec> = {
  // whorl centre behind the hero photographs
  hero: { cx: 1120, cy: 450, rings: 90, base: 8, step: 14 },
  // header menu, footer and the join band: centre near the right edge
  band: { cx: 1250, cy: 430, rings: 98, base: 8, step: 14 },
  // inner page openings and the flagship story
  corner: { cx: 1180, cy: 470, rings: 94, base: 8, step: 14 },
};

/** One closed ring of the print: an ellipse bent by three slow waves, so neighbouring rings never run parallel. */
function ringPath(cx0: number, cy0: number, r0: number) {
  // Small rings need few points; the widest need about one per 14 units of radius
  const steps = Math.max(40, Math.ceil(r0 / 14));
  let d = '';
  for (let j = 0; j < steps; j++) {
    const th = (j / steps) * Math.PI * 2;
    const n = Math.sin(th * 3 + r0 * 0.017) * 0.06 + Math.sin(th * 5 - r0 * 0.0095) * 0.03 + Math.sin(th * 2) * 0.05;
    const r = r0 * (1 + n) * (1 + 0.18 * Math.cos(th - 0.6));
    const x = cx0 + Math.cos(th) * r * 1.15;
    const y = cy0 + Math.sin(th) * r * 0.92;
    // After M, further coordinate pairs are implicit line-tos: this keeps the page weight down
    d += `${j ? ' ' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`;
  }
  return `${d}Z`;
}

// Built once at module load: the same numbers on the server and in the browser
const paths: Record<Variant, string[]> = {
  hero: [],
  band: [],
  corner: [],
};
for (const v of Object.keys(specs) as Variant[]) {
  const s = specs[v];
  paths[v] = Array.from({ length: s.rings }, (_, i) => ringPath(s.cx, s.cy, s.base + i * s.step));
}

export function PrintField({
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
  const s = specs[variant];
  const stroke = tone === 'dark' ? 'rgb(var(--c-sky))' : 'rgb(var(--c-ocean))';
  const peak = tone === 'dark' ? 0.15 : 0.14;

  const rings = paths[variant].map((d, i) => (
    <path
      key={i}
      d={d}
      stroke={stroke}
      strokeOpacity={peak * (1 - (0.45 * i) / s.rings)}
      strokeWidth={1}
      vectorEffect="non-scaling-stroke"
    />
  ));

  return (
    <div aria-hidden data-decorative className={cx('kd-print pointer-events-none overflow-hidden', className)}>
      {/* The whole print moves as one composited layer: animating each ring on its own made the
          browser repaint every path on every frame, which stalled scrolling and left sections blank. */}
      <div className={ok ? 'kd-print-layer h-full w-full' : 'h-full w-full'}>
        {ok ? (
          <motion.svg
            viewBox={`0 0 ${BOX.w} ${BOX.h}`}
            fill="none"
            className="h-full w-full"
            preserveAspectRatio="xMidYMid slice"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.4, delay, ease: [0.22, 1, 0.36, 1] }}
          >
            {rings}
          </motion.svg>
        ) : (
          <svg viewBox={`0 0 ${BOX.w} ${BOX.h}`} fill="none" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
            {rings}
          </svg>
        )}
      </div>
    </div>
  );
}
