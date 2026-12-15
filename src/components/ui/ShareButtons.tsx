'use client';

import { useEffect, useState } from 'react';
import { Check, Link2, Share2 } from 'lucide-react';
import { StableK } from '@/components/ui/StableK';
import { Stable } from '@/components/ui/Stable';
import { useT, useVariants } from '@/i18n/client';

export function ShareButtons({ title }: { title: string }) {
  const t = useT();
  const variants = useVariants();
  const [copied, setCopied] = useState(false);
  const [canShare, setCanShare] = useState(false);
  useEffect(() => setCanShare('share' in navigator), []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      window.prompt(t.common.copyLink, window.location.href);
    }
  };

  return (
    <div className="flex flex-wrap items-center gap-2">
      {canShare && (
        <button type="button" className="btn btn-secondary min-h-[44px] px-4" onClick={() => navigator.share({ title, url: window.location.href }).catch(() => {})}>
          <Share2 size={16} aria-hidden /> <StableK k="common.share" />
        </button>
      )}
      <button type="button" className="btn btn-secondary min-h-[44px] px-4" onClick={copy}>
        {copied ? <Check size={16} aria-hidden /> : <Link2 size={16} aria-hidden />}
        {/* One width for both states and all languages */}
        <Stable text={copied ? t.common.copied : t.common.copyLink} variants={[...(variants['common.copyLink'] ?? [t.common.copyLink]), ...(variants['common.copied'] ?? [t.common.copied])]} />
      </button>
      <span className="sr-only" aria-live="polite">{copied ? t.common.copied : ''}</span>
    </div>
  );
}
