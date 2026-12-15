import { SealLoader } from '@/components/motion/SealLoader';

/**
 * Shown by Next.js only while a page is still being prepared after a link was followed.
 * The pages are built ahead of time, so this is rare; the 450 ms delay in .kd-seal keeps
 * a quick switch from flashing it.
 */
export default function Loading() {
  return <SealLoader />;
}
