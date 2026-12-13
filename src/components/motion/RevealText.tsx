'use client';

import { motion } from 'motion/react';
import { createElement, Fragment } from 'react';
import { useMotionOK } from '@/components/a11y/A11yProvider';

type Props = {
  text: string;
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span';
  className?: string;
  /** Play on mount (hero) instead of when scrolled into view */
  immediate?: boolean;
  delay?: number;
  stagger?: number;
  id?: string;
};

/**
 * Word-by-word masked reveal. Words stay real text in the DOM, so screen readers,
 * search engines and copy-paste see the sentence unchanged.
 */
export function RevealText({ text, as = 'h2', className, immediate = false, delay = 0, stagger = 0.06, id }: Props) {
  const ok = useMotionOK();
  const words = text.split(' ');

  // Above the fold: a CSS animation, so the heading paints from the server HTML
  // without waiting for JavaScript. Reduced motion is handled in globals.css.
  if (immediate) {
    return createElement(
      as,
      { className, id },
      words.map((word, i) => (
        <Fragment key={`${word}-${i}`}>
          <span className="kd-word-mask">
            <span className="kd-word" style={{ animationDelay: `${(delay + i * stagger).toFixed(2)}s` }}>{word}</span>
          </span>
          {i < words.length - 1 ? ' ' : null}
        </Fragment>
      )),
    );
  }

  if (!ok) return createElement(as, { className, id }, text);

  const trigger = { initial: 'hidden', whileInView: 'shown', viewport: { once: true, margin: '0px 0px -12% 0px' } };

  return createElement(
    motion[as],
    { className, id, ...trigger, transition: { staggerChildren: stagger, delayChildren: delay } },
    words.map((word, i) => (
      <Fragment key={`${word}-${i}`}>
        <span className="inline-block overflow-hidden pb-[0.12em] -mb-[0.12em] align-bottom">
          <motion.span
            className="inline-block will-change-transform"
            variants={{ hidden: { y: '105%' }, shown: { y: '0%' } }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          >
            {word}
          </motion.span>
        </span>
        {i < words.length - 1 ? ' ' : null}
      </Fragment>
    )),
  );
}
