'use client';

import { motion } from 'motion/react';
import { useMotionOK } from '@/components/a11y/A11yProvider';

type Props = {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  as?: 'div' | 'li' | 'section' | 'article' | 'figure';
};

/** Used sparingly: for blocks that arrive as a group, not on every element. */
export function Reveal({ children, className, delay = 0, y = 28, as = 'div' }: Props) {
  const ok = useMotionOK();
  const Tag = motion[as];
  if (!ok) {
    const Plain = as;
    return <Plain className={className}>{children}</Plain>;
  }
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </Tag>
  );
}
