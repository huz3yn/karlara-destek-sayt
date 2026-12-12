'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { useMotionOK } from '@/components/a11y/A11yProvider';
import { useMediaQuery } from '@/lib/hooks';

/**
 * Moves its child against the scroll inside a clipped frame. The child should be
 * taller than the frame (scale ~1.15) so no edge shows. Off on phones and under reduced motion.
 */
export function Parallax({ children, amount = 40, className }: { children: React.ReactNode; amount?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const ok = useMotionOK();
  const wide = useMediaQuery('(min-width: 820px)');
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], [-amount, amount]);
  const active = ok && wide;

  return (
    <div ref={ref} className={`relative overflow-hidden ${className ?? ''}`}>
      <motion.div className="absolute inset-[-8%]" style={active ? { y } : undefined}>
        {children}
      </motion.div>
    </div>
  );
}
