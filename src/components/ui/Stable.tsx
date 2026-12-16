import { cx } from '@/lib/format';

type Props = {
  /** The text in the current language */
  text: string;
  /** The same text in every switchable language (variantsOf, useVariants). One or none: plain text. */
  variants?: readonly string[];
  /** Classes for the visible text (e.g. draw-line), so effects follow the text, not the reserved box */
  className?: string;
  /** Where the text sits in the reserved box. Buttons centre; inline links start. */
  align?: 'center' | 'start';
};

/**
 * Reserves the width of the longest translation so a control keeps its size in every language.
 * The other translations are invisible and hidden from assistive technology; only `text` is read.
 */
export function Stable({ text, variants, className, align = 'center' }: Props) {
  const others = (variants ?? []).filter((v) => v !== text);
  if (others.length === 0) return className ? <span className={className}>{text}</span> : <>{text}</>;
  return (
    // nowrap: the reserved width is one line of the longest translation; a flex parent cannot squeeze it into wrapping.
    <span className={cx('kd-stable inline-grid whitespace-nowrap', align === 'center' ? 'justify-items-center' : 'justify-items-start')}>
      <span className={cx('[grid-area:1/1]', className)}>{text}</span>
      {others.map((v) => (
        <span key={v} aria-hidden className="kd-stable-alt invisible [grid-area:1/1]">
          {v}
        </span>
      ))}
    </span>
  );
}
