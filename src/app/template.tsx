'use client';

import { motion } from 'motion/react';
import { useMotionOK } from '@/components/a11y/A11yProvider';

/**
 * Route transition. Never blocks navigation: the new page is in the DOM at once,
 * a ocean-to-electric line sweeps the top edge and the content settles in 0.45 s.
 */
export default function Template({ children }: { children: React.ReactNode }) {
  const ok = useMotionOK();
  if (!ok) return <>{children}</>;
  return (
    <>
      <motion.div
        aria-hidden
        className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-gradient-to-r from-ocean via-ocean to-electric"
        initial={{ scaleX: 0, opacity: 1 }}
        animate={{ scaleX: 1, opacity: 0 }}
        transition={{ scaleX: { duration: 0.6, ease: [0.65, 0, 0.35, 1] }, opacity: { duration: 0.3, delay: 0.55 } }}
      />
      <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}>
        {children}
      </motion.div>
    </>
  );
}
