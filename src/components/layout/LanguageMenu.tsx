'use client';

import { useEffect, useId, useRef, useState } from 'react';
import NextLink from 'next/link';
import { usePathname } from 'next/navigation';
import { Check, ChevronDown } from 'lucide-react';
import { switcherLocales } from '@/i18n/config';
import { localePath, stripLocale } from '@/i18n';
import { useLocale, useT } from '@/i18n/client';
import { cx } from '@/lib/format';

/**
 * The compact form of the language switcher for the header bar when the three codes do not fit
 * (globals.css, "Header bar"): one button with the current code that opens the list of languages.
 * Each name is written in its own language (lang attribute), as in LanguageSwitcher.
 */
export function LanguageMenu({ tone = 'dark', className }: { tone?: 'light' | 'dark'; className?: string }) {
  const t = useT();
  const current = useLocale();
  const path = stripLocale(usePathname());
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const listId = useId();

  useEffect(() => setOpen(false), [path, current]);
  useEffect(() => {
    if (!open) return;
    box.current?.querySelector<HTMLElement>('[aria-current="true"], a')?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        button.current?.focus();
      }
    };
    const onDown = (e: PointerEvent) => {
      if (!box.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onDown);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onDown);
    };
  }, [open]);

  if (switcherLocales.length < 2) return null;
  const here = switcherLocales.find((l) => l.code === current) ?? switcherLocales[0];

  return (
    <div ref={box} className={cx('kd-lang-menu relative', className)} data-tone={tone}>
      <button
        ref={button}
        type="button"
        aria-expanded={open}
        aria-controls={listId}
        aria-label={`${t.language.label}: ${here.label}`}
        onClick={() => setOpen((o) => !o)}
        className="kd-lang-menu-btn inline-flex min-h-[44px] items-center gap-1 rounded-pill px-3.5 text-[0.8125rem] font-semibold tracking-wide"
      >
        <span aria-hidden translate="no">{here.code.toUpperCase()}</span>
        <ChevronDown size={16} aria-hidden className={cx('transition-transform duration-300', open && 'rotate-180')} />
      </button>
      {open && (
        <ul id={listId} aria-label={t.language.label} className="kd-lang-menu-list absolute right-0 top-[calc(100%+10px)] min-w-[12.5rem] p-1.5">
          {switcherLocales.map((l) => {
            const active = l.code === current;
            return (
              <li key={l.code}>
                <NextLink
                  href={localePath(l.code, path)}
                  hrefLang={l.code}
                  lang={l.code}
                  aria-current={active ? 'true' : undefined}
                  className="flex min-h-[44px] items-center justify-between gap-4 rounded-[14px] px-3.5 text-body-sm font-medium"
                >
                  <span>{l.label}</span>
                  {active && <Check size={16} aria-hidden />}
                </NextLink>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
