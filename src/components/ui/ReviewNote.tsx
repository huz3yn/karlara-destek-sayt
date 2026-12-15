'use client';

import { CircleAlert } from 'lucide-react';
import { useT } from '@/i18n/client';
import type { ReviewStatus } from '@/content/types';

/** Shown on content the organization still has to confirm. Turn off with NEXT_PUBLIC_SHOW_REVIEW_NOTES=false. */
export function ReviewNote({ status, text }: { status: ReviewStatus; text?: string }) {
  const t = useT();
  if (status !== 'needs-approval' || process.env.NEXT_PUBLIC_SHOW_REVIEW_NOTES === 'false') return null;
  return (
    <p className="review-note">
      <CircleAlert size={14} aria-hidden />
      {text ?? t.common.needsApproval}
    </p>
  );
}
