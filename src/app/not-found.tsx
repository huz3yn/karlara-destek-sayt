import Link from 'next/link';
import { GestureLine } from '@/components/motion/GestureLine';
import { t } from '@/i18n/az';

export default function NotFound() {
  return (
    <section className="wrap flex min-h-[80svh] flex-col justify-center pb-24 pt-40">
      <GestureLine name="converse" className="w-full max-w-md text-petrol" />
      <h1 className="mt-10 max-w-[16ch] text-h1">{t.notFound.title}</h1>
      <p className="mt-6 max-w-prose text-lead text-ink-soft">{t.notFound.text}</p>
      <div className="mt-10">
        <Link href="/" className="btn btn-primary">{t.notFound.home}</Link>
      </div>
    </section>
  );
}
