'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { Logo } from './Logo';
import { Magnetic } from '@/components/motion/Magnetic';
import { mainNav, joinLink } from '@/content/nav';
import { contactChannels } from '@/content/site';
import { t } from '@/i18n/az';
import { cx } from '@/lib/format';

const isActive = (path: string, href: string) => path === href || path.startsWith(`${href}/`);

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  // Mobile menu: lock scroll, trap focus, close on Escape
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const focusables = () => Array.from(menuRef.current?.querySelectorAll<HTMLElement>('a, button') ?? []);
    focusables()[0]?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        toggleRef.current?.focus();
      }
      if (e.key === 'Tab') {
        const list = [toggleRef.current!, ...focusables()];
        const i = list.indexOf(document.activeElement as HTMLElement);
        if (e.shiftKey && i <= 0) { e.preventDefault(); list[list.length - 1].focus(); }
        else if (!e.shiftKey && i === list.length - 1) { e.preventDefault(); list[0].focus(); }
      }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const instagram = contactChannels.find((c) => c.kind === 'instagram')!;

  return (
    <header
      className={cx(
        'fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,height] duration-500 ease-out',
        open ? 'bg-transparent' : scrolled ? 'bg-paper/90 shadow-[0_1px_0_rgb(var(--c-line))] backdrop-blur-md' : 'bg-transparent',
      )}
    >
      <div className={cx('wrap flex items-center justify-between gap-6 transition-[height] duration-500 ease-out', scrolled ? 'h-16' : 'h-[76px]')}>
        <div className="relative z-[2]">
          <Logo tone={open ? 'light' : 'dark'} />
        </div>

        <nav aria-label={t.nav.label} className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {mainNav.map((item) => {
              const active = isActive(pathname, item.href);
              return (
                <li key={item.href} className="relative">
                  <Link
                    href={item.href}
                    aria-current={active ? 'page' : undefined}
                    className={cx(
                      'relative inline-flex min-h-[44px] items-center px-3 text-body-sm font-medium transition-colors xl:px-4',
                      active ? 'text-petrol' : 'text-ink-soft hover:text-ink',
                    )}
                  >
                    <span className="draw-line pb-0.5">{item.label}</span>
                    {active && (
                      <motion.span
                        layoutId="nav-indicator"
                        className="absolute inset-x-3 bottom-1.5 h-[2px] rounded-pill bg-petrol xl:inset-x-4"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      />
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="relative z-[2] flex items-center gap-2">
          <Magnetic className="hidden sm:inline-flex">
            <Link
              href={joinLink.href}
              aria-current={isActive(pathname, joinLink.href) ? 'page' : undefined}
              className={cx('btn min-h-[44px] px-5', open ? 'btn-light' : 'btn-primary')}
            >
              {joinLink.label}
            </Link>
          </Magnetic>
          <button
            ref={toggleRef}
            type="button"
            className={cx(
              'grid h-12 w-12 place-items-center rounded-pill transition-colors lg:hidden',
              open ? 'bg-white/10 text-white' : 'bg-mint text-ink hover:bg-aqua',
            )}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? t.nav.closeMenu : t.nav.openMenu}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X size={22} aria-hidden /> : <Menu size={22} aria-hidden />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            ref={menuRef}
            className="fixed inset-0 z-[1] flex flex-col overflow-y-auto bg-petrol-900 pt-[96px] text-white lg:hidden"
            initial={{ clipPath: 'circle(0% at calc(100% - 48px) 38px)' }}
            animate={{ clipPath: 'circle(150% at calc(100% - 48px) 38px)' }}
            exit={{ clipPath: 'circle(0% at calc(100% - 48px) 38px)' }}
            transition={{ duration: 0.6, ease: [0.65, 0, 0.35, 1] }}
          >
            <nav aria-label={t.nav.label} className="wrap flex-1">
              <ul className="border-t border-white/15">
                {[{ href: '/', label: t.nav.home }, ...mainNav, joinLink].map((item, i) => (
                  <motion.li
                    key={item.href}
                    className="border-b border-white/15"
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.15 + i * 0.05, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <Link
                      href={item.href}
                      aria-current={pathname === item.href || (item.href !== '/' && isActive(pathname, item.href)) ? 'page' : undefined}
                      className="flex min-h-[64px] items-center justify-between font-display text-[clamp(1.75rem,7vw,2.5rem)] aria-[current=page]:text-amber"
                    >
                      {item.label}
                      <ArrowUpRight size={22} aria-hidden className="opacity-50" />
                    </Link>
                  </motion.li>
                ))}
              </ul>
            </nav>
            <div className="wrap pb-24 pt-8 text-body-sm text-aqua">
              <a href={instagram.href} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[44px] items-center gap-2 underline underline-offset-4">
                Instagram {instagram.value}
                <span className="sr-only">({t.common.externalLink})</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
