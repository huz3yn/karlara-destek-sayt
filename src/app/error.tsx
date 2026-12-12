'use client';

import { t } from '@/i18n/az';

export default function Error({ reset }: { error: Error; reset: () => void }) {
  return (
    <section className="wrap flex min-h-[70svh] flex-col justify-center pb-24 pt-40" role="alert">
      <h1 className="max-w-[18ch] text-h2">{t.error.title}</h1>
      <p className="mt-6 max-w-prose text-lead text-ink-soft">{t.error.text}</p>
      <div className="mt-10">
        <button type="button" onClick={reset} className="btn btn-primary">{t.error.retry}</button>
      </div>
    </section>
  );
}
