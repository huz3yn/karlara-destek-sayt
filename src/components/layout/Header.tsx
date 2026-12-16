'use client';

import Link from '@/i18n/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { Logo } from './Logo';
import { LanguageSwitcher } from './LanguageSwitcher';
import { LanguageMenu } from './LanguageMenu';
import { PrintField } from '@/components/motion/PrintField';
import { getNav } from '@/content/nav';
import type { ContactChannel } from '@/content/types';
import { useT, useVariants } from '@/i18n/client';
import { Stable } from '@/components/ui/Stable';
import { stripLocale } from '@/i18n';
import { cx } from '@/lib/format';

const isActive = (path: string, href: string) => path === href || path.startsWith(`${href}/`);

/** instagram: the association's Instagram channel, read on the server (SiteShell) in the page's language. */
export function Header({ instagram }: { instagram: ContactChannel }) {
  const t = useT();
  const variants = useVariants();
  const { mainNav, joinLink } = getNav(t);
  // Compared without the language prefix, so /ru/xeberler marks "Xəbərlər" as current.
  const pathname = stripLocale(usePathname());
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

  // The burger button shows or hides with the bar's width and the text size (globals.css, "Header bar"):
  // when it disappears, an open full-screen menu closes with it
  useEffect(() => {
    if (!open) return;
    const check = () => { if (toggleRef.current && !toggleRef.current.offsetParent) setOpen(false); };
    const mo = new MutationObserver(check);
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-text'] });
    window.addEventListener('resize', check);
    return () => { mo.disconnect(); window.removeEventListener('resize', check); };
  }, [open]);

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

  // Over the navy home hero the capsule is dark glass, so its content turns light
  const overDark = open || (pathname === '/' && !scrolled);

  return (
    <header
      data-over={overDark ? 'dark' : undefined}
      className={cx(
        'fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,height] duration-500 ease-out',
        open ? 'bg-transparent' : scrolled ? 'bg-cloud/85 shadow-header backdrop-blur-xl' : 'bg-transparent',
      )}
    >
      <div className={cx('wrap flex items-center justify-between gap-6 transition-[height] duration-500 ease-out', scrolled ? 'h-16' : 'h-[76px]')}>
        <div className="relative z-[2]">
          <Logo tone={overDark ? 'light' : 'dark'} />
        </div>

        <nav aria-label={t.nav.label} className="kd-nav-desktop hidden lg:block">
          <ul className="flex items-center gap-1">
            {mainNav.map((item) => {
              const active = isActive(pathname, item.href);
              return (
                <li key={item.href} className="relative">
                  <Link
                    href={item.href}
                    aria-current={active ? 'page' : undefined}
                    className={cx(
                      'relative inline-flex min-h-[44px] items-center whitespace-nowrap px-3 text-body-sm font-medium transition-colors',
                      overDark ? (active ? 'text-white' : 'text-white/75 hover:text-white') : active ? 'text-ocean' : 'text-ink-soft hover:text-ink',
                    )}
                  >
                    <Stable text={item.label} variants={variants[item.key]} className="draw-line pb-0.5" />
                    {active && (
                      <motion.span
                        layoutId="nav-indicator"
                        className={cx('absolute inset-x-3 bottom-1.5 h-[2px] rounded-pill', overDark ? 'bg-sky' : 'bg-signal')}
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
          {/* The compact language button at every size the bar can hold it (globals.css, "Header bar"); the footer and the mobile menu always list the languages */}
          <LanguageMenu tone={overDark ? 'light' : 'dark'} className="kd-bar-langmenu" />
          <Link
            href={joinLink.href}
            aria-current={isActive(pathname, joinLink.href) ? 'page' : undefined}
            className={cx('btn hidden min-h-[44px] whitespace-nowrap px-5 sm:inline-flex', overDark ? 'btn-light' : 'btn-primary')}
          >
            {/* Keeps the width of its longest translation, so the switcher and menu stay put between languages */}
            <Stable text={joinLink.label} variants={variants[joinLink.key]} />
          </Link>
          <button
            ref={toggleRef}
            type="button"
            className={cx(
              'kd-nav-toggle grid h-12 w-12 place-items-center rounded-pill transition-colors lg:hidden',
              overDark ? 'bg-white/10 text-white hover:bg-white/20' : 'bg-ice text-navy hover:bg-sky/60',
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
            className="kd-nav-mobile ground-deep fixed inset-0 z-[1] flex flex-col overflow-y-auto pt-[96px] text-white"
            initial={{ clipPath: 'circle(0% at calc(100% - 48px) 38px)' }}
            animate={{ clipPath: 'circle(150% at calc(100% - 48px) 38px)' }}
            exit={{ clipPath: 'circle(0% at calc(100% - 48px) 38px)' }}
            transition={{ duration: 0.6, ease: [0.65, 0, 0.35, 1] }}
          >
            <nav aria-label={t.nav.label} className="wrap flex-1">
              <ul className="kd-menu-list border-t border-white/15">
                {[{ href: '/', label: t.nav.home }, ...mainNav, joinLink].map((item, i) => (
                  <motion.li
                    key={item.href}
                    className={cx('kd-menu-item border-b border-white/15', item.href === joinLink.href && 'kd-menu-join')}
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.15 + i * 0.05, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <Link
                      href={item.href}
                      aria-current={pathname === item.href || (item.href !== '/' && isActive(pathname, item.href)) ? 'page' : undefined}
                      className="flex min-h-[64px] items-center justify-between font-display text-[clamp(1.6rem,6.5vw,2.25rem)] font-bold tracking-tightish aria-[current=page]:text-sky"
                    >
                      {item.label}
                      <ArrowUpRight size={22} aria-hidden className="opacity-50" />
                    </Link>
                  </motion.li>
                ))}
              </ul>
            </nav>
            <PrintField variant="band" className="absolute inset-0 -z-[1] opacity-50" delay={0.3} />
            <LanguageSwitcher tone="light" size="large" className="kd-menu-lang wrap pt-8" />
            <div className="kd-menu-social wrap pb-24 pt-8 text-body-sm text-sky">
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
