'use client';

/**
 * Days, hours and minutes until the end of a date in Baku time, updated once a minute; only in the last
 * 7 days (earlier, a countdown of weeks creates no urgency and only takes room): before that the fallback
 * line is shown. Nothing once passed.
 */
import { useEffect, useState } from 'react';
import { useT } from '@/i18n/client';

const left = (end: number) => Math.max(0, end - Date.now());

const WEEK = 7 * 864e5;

export function Countdown({ until, fallback }: { until: string; fallback: React.ReactNode }) {
  const t = useT();
  const end = Date.parse(`${until}T23:59:59+04:00`);
  const [ms, setMs] = useState<number | null>(null);
  useEffect(() => {
    setMs(left(end));
    const id = setInterval(() => setMs(left(end)), 60_000);
    return () => clearInterval(id);
  }, [end]);
  if (ms === 0) return null;
  if (ms === null || ms > WEEK) return <>{fallback}</>;
  const parts = ms === null ? null : [Math.floor(ms / 864e5), Math.floor(ms / 36e5) % 24, Math.floor(ms / 6e4) % 60];
  const u = t.courses.lp.units;
  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
      <span className="text-body-sm text-white/75">{t.courses.lp.countdown}</span>
      <div className="flex gap-2" role="timer" aria-live="off">
        {[u.d, u.h, u.m].map((unit, i) => (
          <span key={unit} className="kd-count">
            <span className="kd-count__n">{parts ? String(parts[i]).padStart(i ? 2 : 1, '0') : '–'}</span>
            <span className="kd-count__u">{unit}</span>
          </span>
        ))}
      </div>
    </div>
  );
}
