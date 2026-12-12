import { gesturePaths } from '@/components/motion/gestures';

/** Shown while a route's data loads: the "flow" gesture traced on a loop. */
export default function Loading() {
  return (
    <div className="grid min-h-[70svh] place-items-center pt-24" role="status" aria-live="polite">
      <svg viewBox="0 0 400 200" className="w-48 text-petrol" aria-hidden>
        <path d={gesturePaths.flow} fill="none" stroke="rgb(var(--c-line))" strokeWidth="3" />
        <path d={gesturePaths.flow} fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" pathLength={1} strokeDasharray="0.25 0.75" className="animate-[kd-trace_1.6s_linear_infinite]" />
      </svg>
      <span className="sr-only">Yüklənir…</span>
      <style>{`@keyframes kd-trace { to { stroke-dashoffset: -1; } }`}</style>
    </div>
  );
}
