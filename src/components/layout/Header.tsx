'use client';

import Link from '@/i18n/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, ArrowUpRight, ChevronDown, GraduationCap, Menu, X } from 'lucide-react';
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

type SubLink = { href: string; label: string; hint?: string };

/** instagram: the association's Instagram channel, read on the server (SiteShell) in the page's language.
 *  activityLinks: the activity pages, listed with the lessons page under "Fəaliyyətimiz". */
export function Header({ instagram, activityLinks }: { instagram: ContactChannel; activityLinks: SubLink[] }) {
  const t = useT();
  const variants = useVariants();
  const { mainNav, joinLink, lessonsLink } = getNav(t);
  const subLinks: SubLink[] = [...activityLinks, lessonsLink];
  const subIds = new Set(subLinks.map((s) => s.href));
  const isParent = (href: string) => href === '/fealiyyetimiz';
  // Compared without the language prefix, so /ru/xeberler marks "Xəbərlər" as current.
  const pathname = stripLocale(usePathname());
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  // Desktop: the "Fəaliyyətimiz" list opens on mouse hover or keyboard focus. Phones: a toggle in the menu row.
  const [sub, setSub] = useState(false);
  const [subMobile, setSubMobile] = useState(false);
  const subTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const subRef = useRef<HTMLLIElement>(null);
  const escaped = useRef(false); // Escape returns focus to "Fəaliyyətimiz" without reopening the list
  const lastPointer = useRef(''); // touch or pen: the first tap on "Fəaliyyətimiz" opens the list (tablets)
  const menuRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
    setSub(false);
  }, [pathname]);
  // A tap outside closes the list opened by touch
  useEffect(() => {
    if (!sub) return;
    const onDown = (e: PointerEvent) => { if (!subRef.current?.contains(e.target as Node)) setSub(false); };
    document.addEventListener('pointerdown', onDown);
    return () => document.removeEventListener('pointerdown', onDown);
  }, [sub]);
  useEffect(() => {
    if (!open) setSubMobile(subLinks.some((s) => isActive(pathname, s.href)));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, pathname]);
  const openSub = (e: React.PointerEvent) => {
    if (e.pointerType !== 'mouse') return;
    clearTimeout(subTimer.current);
    setSub(true);
  };
  const closeSub = (e: React.PointerEvent) => {
    if (e.pointerType !== 'mouse') return;
    subTimer.current = setTimeout(() => setSub(false), 180);
  };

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
              const parent = isParent(item.href);
              // A page in the "Fəaliyyətimiz" list marks the parent as the current section (aria-current="true")
              const inSection = parent && subLinks.some((s) => isActive(pathname, s.href));
              const active = isActive(pathname, item.href) || inSection;
              return (
                <li
                  key={item.href}
                  ref={parent ? subRef : undefined}
                  className="relative"
                  onPointerEnter={parent ? openSub : undefined}
                  onPointerLeave={parent ? closeSub : undefined}
                  onFocus={parent ? (e) => { if (escaped.current) escaped.current = false; else if ((e.target as HTMLElement).matches(':focus-visible')) setSub(true); } : undefined}
                  onBlur={parent ? (e) => { if (!subRef.current?.contains(e.relatedTarget as Node)) setSub(false); } : undefined}
                  onKeyDown={parent ? (e) => { if (e.key === 'Escape' && sub) { setSub(false); escaped.current = subRef.current?.querySelector('a') !== document.activeElement; subRef.current?.querySelector('a')?.focus(); } } : undefined}
                >
                  <Link
                    href={item.href}
                    onPointerDown={parent ? (e) => { lastPointer.current = e.pointerType; } : undefined}
                    onClick={parent ? (e) => { if (lastPointer.current !== 'mouse' && lastPointer.current && !sub) { e.preventDefault(); setSub(true); } lastPointer.current = ''; } : undefined}
                    aria-expanded={parent ? sub : undefined}
                    aria-current={isActive(pathname, item.href) && !subIds.has(pathname) ? 'page' : inSection ? 'true' : undefined}
                    className={cx(
                      'relative inline-flex min-h-[44px] items-center whitespace-nowrap px-3 text-body-sm font-medium transition-colors',
                      overDark ? (active ? 'text-white' : 'text-white/75 hover:text-white') : active ? 'text-ocean' : 'text-ink-soft hover:text-ink',
                    )}
                  >
                    <Stable text={item.label} variants={variants[item.key]} className="draw-line pb-0.5" />
                    {parent && <ChevronDown size={14} aria-hidden className={cx('ml-1 shrink-0 transition-transform duration-300', sub && 'rotate-180')} />}
                    {active && (
                      <motion.span
                        layoutId="nav-indicator"
                        className={cx('absolute inset-x-3 bottom-1.5 h-[2px] rounded-pill', overDark ? 'bg-sky' : 'bg-signal')}
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      />
                    )}
                  </Link>
                  {parent && (
                    <div className="kd-subnav" data-open={sub ? '' : undefined}>
                      <ul className="kd-subnav__panel">
                        <li className="kd-subnav__all">
                          <Link href={item.href} aria-current={pathname === item.href ? 'page' : undefined} tabIndex={sub ? undefined : -1} className="kd-subnav__link">
                            <span className="flex-1 font-semibold text-ocean">{t.home.allActivities}</span>
                            <ArrowRight size={18} aria-hidden className="mt-0.5 shrink-0 text-ocean" />
                          </Link>
                        </li>
                        {subLinks.map((s) => (
                          <li key={s.href} className={cx(s.href === lessonsLink.href && 'kd-subnav__lessons')}>
                            <Link href={s.href} aria-current={isActive(pathname, s.href) ? 'page' : undefined} tabIndex={sub ? undefined : -1} className="kd-subnav__link">
                              {s.href === lessonsLink.href && <GraduationCap size={20} aria-hidden className="mt-0.5 shrink-0 text-ocean" />}
                              <span>
                                <span className="block font-semibold">{s.label}</span>
                                {s.hint && <span className="mt-0.5 block text-[0.8125rem] font-normal text-ink-mute">{s.hint}</span>}
                              </span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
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
            data-lenis-prevent
            className="kd-nav-mobile ground-deep fixed inset-0 z-[1] flex flex-col overflow-y-auto pt-[96px] text-white"
            // Opacity only, which the browser can run on the compositor; the rows rise with a CSS animation
            // (kd-menu-in). The earlier growing clip-path circle changed the visible area on every frame,
            // which made the browser redraw the whole full-screen menu each time.
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, transition: { duration: 0.28, ease: 'easeOut' } }}
            exit={{ opacity: 0, transition: { duration: 0.18, ease: 'easeIn' } }}
          >
            <nav aria-label={t.nav.label} className="wrap flex-1">
              <ul className="kd-menu-list border-t border-white/15">
                {[{ href: '/', label: t.nav.home }, ...mainNav, joinLink].map((item, i) => (
                  <li
                    key={item.href}
                    className={cx('kd-menu-item kd-menu-in border-b border-white/15', item.href === joinLink.href && 'kd-menu-join')}
                    style={{ animationDelay: `${80 + i * 35}ms` }}
                  >
                    {isParent(item.href) ? (
                      <>
                        <div className="kd-menu-row flex items-center gap-2">
                          <Link
                            href={item.href}
                            aria-current={pathname === item.href ? 'page' : undefined}
                            className="flex min-h-[64px] flex-1 items-center font-display text-[clamp(1.6rem,6.5vw,2.25rem)] font-bold tracking-tightish aria-[current=page]:text-sky"
                          >
                            {item.label}
                          </Link>
                          <button
                            type="button"
                            aria-expanded={subMobile}
                            aria-controls="mobile-subnav"
                            aria-label={t.nav.showSub}
                            onClick={() => setSubMobile((v) => !v)}
                            className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-white/10 transition-colors hover:bg-white/20"
                          >
                            <ChevronDown size={22} aria-hidden className={cx('transition-transform duration-300', subMobile && 'rotate-180')} />
                          </button>
                        </div>
                        {subMobile && (
                          <ul id="mobile-subnav" className="kd-menu-sub pb-3">
                            {subLinks.map((s) => (
                              <li key={s.href}>
                                <Link
                                  href={s.href}
                                  aria-current={isActive(pathname, s.href) ? 'page' : undefined}
                                  className="flex min-h-[48px] items-center gap-3 pl-4 text-lead font-semibold text-white/85 aria-[current=page]:text-sky"
                                >
                                  {s.href === lessonsLink.href && <GraduationCap size={20} aria-hidden className="shrink-0 text-sky" />}
                                  {s.label}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        )}
                      </>
                    ) : (
                    <Link
                      href={item.href}
                      aria-current={pathname === item.href || (item.href !== '/' && isActive(pathname, item.href)) ? 'page' : undefined}
                      className="flex min-h-[64px] items-center justify-between font-display text-[clamp(1.6rem,6.5vw,2.25rem)] font-bold tracking-tightish aria-[current=page]:text-sky"
                    >
                      {item.label}
                      <ArrowUpRight size={22} aria-hidden className="opacity-50" />
                    </Link>
                    )}
                  </li>
                ))}
              </ul>
            </nav>
            <PrintField variant="band" className="absolute inset-0 -z-[1] opacity-50" fade={false} />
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
