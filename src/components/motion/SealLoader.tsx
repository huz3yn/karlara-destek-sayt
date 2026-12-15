'use client';

import { cx } from '@/lib/format';
import { sealLogo } from './sealLogo';
import { useT } from '@/i18n/client';

/**
 * "Seal" loading screen: the organization's logo inside a hairline ring, its name below.
 * It is shown only when loading is actually slow: the overlay stays invisible for its
 * first 450 ms (see .kd-seal in globals.css), so a fast load never flashes it.
 *
 * The ring is indeterminate (a short arc turning), because the real progress is unknown;
 * when `done` is set, the arc closes, the content lifts away and the panel opens upwards.
 *
 * Only transform and opacity move. The name no longer animates its letter spacing:
 * that changed the layout on every frame, so the centred logo snapped between pixels
 * and looked as if it trembled.
 *
 * The logo is inlined in the HTML (sealLogo.ts), so it shows even when the network is slow.
 */
export function SealLoader({ done = false, className }: { done?: boolean; className?: string }) {
  const t = useT();
  return (
    <div aria-hidden data-decorative className={cx('kd-seal', done && 'is-done', className)}>
      <div className="kd-seal-body">
        <div className="kd-seal-mark">
          <div className="kd-seal-spin">
            <svg viewBox="0 0 100 100" className="h-full w-full overflow-visible">
              <circle cx="50" cy="50" r="47" fill="none" stroke="rgb(255 255 255 / 0.1)" strokeWidth="0.8" />
              <circle
                className="kd-seal-arc"
                cx="50"
                cy="50"
                r="47"
                fill="none"
                stroke="rgb(var(--c-sky))"
                strokeWidth="1.4"
                strokeLinecap="round"
                pathLength={1}
                transform="rotate(-90 50 50)"
              />
            </svg>
          </div>
          <span className="kd-seal-logo">
            {/* Inline image, not next/image: on a slow network a separate logo file would still be loading here */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={sealLogo} alt="" width={150} height={150} decoding="sync" className="h-full w-full object-cover" />
          </span>
        </div>
        <p className="kd-seal-name font-display">{t.brand.name}</p>
        <p className="kd-seal-tag">{t.brand.type}</p>
      </div>
    </div>
  );
}
