'use client';

import { useEffect, useId, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Accessibility, X, RotateCcw } from 'lucide-react';
import { useA11y } from './A11yProvider';
import type { A11yPrefs } from './prefs';
import { t } from '@/i18n/az';
import { cx } from '@/lib/format';

type SwitchKey = 'contrast' | 'motion' | 'focus' | 'readable';
const switches: { key: SwitchKey; on: A11yPrefs[SwitchKey]; off: A11yPrefs[SwitchKey]; label: string }[] = [
  { key: 'contrast', on: 'high', off: 'normal', label: t.a11y.contrast },
  { key: 'motion', on: 'reduce', off: 'auto', label: t.a11y.motion },
  { key: 'focus', on: 'strong', off: 'normal', label: t.a11y.focus },
  { key: 'readable', on: 'on', off: 'off', label: t.a11y.readable },
];

export function A11yToolbar() {
  const { prefs, setPref, reset, systemReduce } = useA11y();
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const titleId = useId();

  useEffect(() => {
    if (!open) return;
    const first = panelRef.current?.querySelector<HTMLElement>('button, [href], input');
    first?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    const onClick = (e: MouseEvent) => {
      const target = e.target as Node;
      if (!panelRef.current?.contains(target) && !buttonRef.current?.contains(target)) setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('mousedown', onClick);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('mousedown', onClick);
    };
  }, [open]);

  const changed =
    prefs.text !== 'md' || prefs.contrast !== 'normal' || prefs.motion !== 'auto' || prefs.focus !== 'normal' || prefs.readable !== 'off';

  return (
    <div className="fixed bottom-4 left-4 z-[60] print:hidden">
      <AnimatePresence>
        {open && (
          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="false"
            aria-labelledby={titleId}
            initial={{ opacity: 0, y: 12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="absolute bottom-16 left-0 w-[min(22rem,calc(100vw-2rem))] origin-bottom-left rounded-lg border border-line bg-surface p-5 shadow-lift"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 id={titleId} className="font-sans text-h4 font-semibold tracking-normal">
                  {t.a11y.title}
                </h2>
                <p className="mt-1 text-body-sm text-ink-mute">{t.a11y.intro}</p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setOpen(false);
                  buttonRef.current?.focus();
                }}
                className="grid h-11 w-11 shrink-0 place-items-center rounded-pill text-ink-soft hover:bg-mint"
                aria-label={t.a11y.close}
              >
                <X size={20} aria-hidden />
              </button>
            </div>

            <fieldset className="mt-5">
              <legend className="text-body-sm font-semibold">{t.a11y.textSize}</legend>
              <div className="mt-2 grid grid-cols-3 gap-1 rounded-pill bg-mint p-1">
                {(['md', 'lg', 'xl'] as const).map((size, i) => (
                  <button
                    key={size}
                    type="button"
                    aria-pressed={prefs.text === size}
                    onClick={() => setPref('text', size)}
                    className={cx(
                      'min-h-[44px] rounded-pill font-semibold transition-colors',
                      prefs.text === size ? 'bg-petrol text-white' : 'text-ink-soft hover:bg-white',
                    )}
                    style={{ fontSize: `${0.875 + i * 0.125}rem` }}
                  >
                    {t.a11y.sizes[size]}
                  </button>
                ))}
              </div>
            </fieldset>

            <ul className="mt-4 divide-y divide-line">
              {switches.map((s) => {
                const checked = prefs[s.key] === s.on;
                return (
                  <li key={s.key}>
                    <button
                      type="button"
                      role="switch"
                      aria-checked={checked}
                      onClick={() => setPref(s.key, (checked ? s.off : s.on) as never)}
                      className="flex min-h-[52px] w-full items-center justify-between gap-4 text-left text-body-sm font-medium"
                    >
                      <span>{s.label}</span>
                      <span
                        aria-hidden
                        className={cx(
                          'relative h-7 w-12 shrink-0 rounded-pill border-2 transition-colors',
                          checked ? 'border-petrol bg-petrol' : 'border-line-strong bg-white',
                        )}
                      >
                        <span
                          className={cx(
                            'absolute top-0.5 h-5 w-5 rounded-pill transition-transform duration-300 ease-out',
                            checked ? 'translate-x-[22px] bg-white' : 'translate-x-0.5 bg-ink-mute',
                          )}
                        />
                      </span>
                    </button>
                    {s.key === 'motion' && systemReduce && !checked && (
                      <p className="-mt-2 pb-3 text-[0.8125rem] text-ink-mute">{t.a11y.systemMotion}</p>
                    )}
                  </li>
                );
              })}
            </ul>

            <button
              type="button"
              onClick={reset}
              disabled={!changed}
              className="mt-3 inline-flex min-h-[44px] items-center gap-2 text-body-sm font-semibold text-petrol disabled:opacity-40"
            >
              <RotateCcw size={16} aria-hidden />
              {t.a11y.reset}
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        ref={buttonRef}
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-label={t.a11y.open}
        className="grid h-14 w-14 place-items-center rounded-pill bg-petrol-900 text-white shadow-lift transition-transform duration-300 ease-out hover:scale-105 active:scale-95"
      >
        <Accessibility size={26} aria-hidden />
      </button>
    </div>
  );
}
