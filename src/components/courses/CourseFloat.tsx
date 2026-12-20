'use client';

/**
 * Home page course announcement: a small card that slides in at the bottom right once the visitor scrolls
 * past the hero and leads to the lessons page. Phones get a one-line pill instead of the card (the card
 * covered a fifth of the screen). Closed, it stays away for 7 days (localStorage). Kept clear of the
 * accessibility button on the left.
 */
import { useEffect, useState } from 'react';
import { ArrowRight, X } from 'lucide-react';
import Link from '@/i18n/link';
import { useT } from '@/i18n/client';

const KEEP_CLOSED = 7 * 864e5;

export function CourseFloat({ title, meta, short, href, label, storageKey }: { title: string; meta: string; short: string; href: string; label: string; storageKey: string }) {
  const t = useT();
  const [shown, setShown] = useState(false);
  const [closed, setClosed] = useState(true);

  useEffect(() => {
    const at = Number(localStorage.getItem(storageKey) || 0);
    setClosed(Date.now() - at < KEEP_CLOSED);
    const onScroll = () => setShown(window.scrollY > window.innerHeight * 0.7);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [storageKey]);

  if (closed) return null;
  const close = () => {
    localStorage.setItem(storageKey, String(Date.now()));
    setClosed(true);
  };
  const tab = shown ? 0 : -1;
  return (
    <aside className="kd-float" data-shown={shown ? '' : undefined} aria-hidden={!shown} aria-label={t.courses.open}>
      {/* Card: from 640px */}
      <div className="kd-float__card">
        <p className="flex items-center gap-2 text-[0.8125rem] font-semibold text-[#0b6b3a]">
          <span aria-hidden className="kd-course-dot" />
          {t.courses.open}
        </p>
        <p className="mt-1 font-display font-semibold text-navy">{title}</p>
        <p className="mt-0.5 text-body-sm text-ink-mute">{meta}</p>
        <Link href={href} tabIndex={tab} className="btn btn-primary mt-3 w-full px-5">
          {label}
          <ArrowRight size={18} aria-hidden className="btn-icon" />
        </Link>
      </div>
      {/* Pill: phones */}
      <Link href={href} tabIndex={tab} className="kd-float__pill">
        <span aria-hidden className="kd-course-dot shrink-0 text-[#16a34a]" />
        <span className="min-w-0 truncate font-semibold text-navy">{t.courses.newGroup} · {short}</span>
        <span className="ml-auto inline-flex shrink-0 items-center gap-1 rounded-pill bg-ocean px-3 py-1.5 text-[0.8125rem] font-semibold text-white">
          {t.courses.lp.see}
          <ArrowRight size={14} aria-hidden />
        </span>
      </Link>
      <button type="button" tabIndex={tab} aria-label={t.courses.dismiss} onClick={close} className="kd-float__close grid place-items-center rounded-full text-ink-mute hover:bg-ice">
        <X size={18} aria-hidden />
      </button>
    </aside>
  );
}
