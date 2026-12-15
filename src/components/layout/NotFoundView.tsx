'use client';

import Link from '@/i18n/link';
import { GestureLine } from '@/components/motion/GestureLine';
import { StableK } from '@/components/ui/StableK';
import { useT } from '@/i18n/client';

/**
 * The not-found content. A client component on purpose: not-found pages have no route params,
 * so it takes the language from the I18nProvider instead of the per-request server value.
 */
export function NotFoundView() {
  const t = useT();
  return (
    <section className="wrap flex min-h-[80svh] flex-col justify-center pb-24 pt-40">
      <GestureLine name="converse" className="w-full max-w-md text-ocean" />
      <h1 className="mt-10 max-w-[16ch] text-h1">{t.notFound.title}</h1>
      <p className="mt-6 max-w-prose text-lead text-ink-soft">{t.notFound.text}</p>
      <div className="mt-10">
        <Link href="/" className="btn btn-primary"><StableK k="notFound.home" /></Link>
      </div>
    </section>
  );
}
