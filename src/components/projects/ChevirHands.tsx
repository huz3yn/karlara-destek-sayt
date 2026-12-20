'use client';

/**
 * The hand animation of chevirapp.com's hero, redrawn on a 2D canvas so this site does not load three.js:
 * the same 40 recorded two-hand poses (chevirAssets), the same camera (35° perspective, scene scaled 1.6 and
 * framed like Chevir's hand3d), colours, dot sizes and timing. Chevir's additive glow sprites vanish on its light
 * ground, so they are left out (one pose every 0.085 s, a 1.5 s rest after
 * the last pose, a 1 s start delay). Draws only while visible. With reduced motion it shows Chevir's logo
 * instead, as chevirapp.com does.
 */
import { useEffect, useRef } from 'react';
import { useMotionOK } from '@/components/a11y/A11yProvider';
import { CHEVIR_BOUNDS as K, CHEVIR_DOT_SCALE as L, CHEVIR_LINKS, CHEVIR_LOGO, CHEVIR_POSES } from './chevirAssets';

const LEFT = '#0071ef';
const RIGHT = '#0039cd';
const SCALE = 1.6;
const FOV = 35;
const STEP = 0.085;
const REST = 1.5;
const START = 1;

/** Camera distance that fits every pose, chevirapp.com's own rule (hand3d F) */
function distance(aspect: number) {
  const r = Math.tan((FOV * Math.PI) / 360);
  const a = K.maxSpanHalf[0] * SCALE, o = K.maxSpanHalf[1] * SCALE;
  const s = K.halfExtents[0] * SCALE, c = K.halfExtents[1] * SCALE, l = K.halfExtents[2] * SCALE;
  return Math.max(o / (0.5 * r), a / (0.75 * r * aspect), c / (0.97 * r), s / (0.97 * r * aspect)) + l;
}

export function ChevirLogo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 1080 1080" className={className} aria-hidden>
      <defs>
        <linearGradient id="kd-chevir-a" x1="19.7" y1="540.2" x2="528" y2="540.2" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#0071ef" />
          <stop offset="1" stopColor="#0021bf" />
        </linearGradient>
        <linearGradient id="kd-chevir-b" x1="552" y1="540" x2="1060.3" y2="540" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#0071ef" />
          <stop offset="1" stopColor="#0021bf" />
        </linearGradient>
        <linearGradient id="kd-chevir-dl" x1="365.9" y1="594.3" x2="480.9" y2="594.3" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#0071ef" />
          <stop offset="1" stopColor="#0021bf" />
        </linearGradient>
        <linearGradient id="kd-chevir-dr" x1="599.1" y1="594.3" x2="714.1" y2="594.3" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#0071ef" />
          <stop offset="1" stopColor="#0021bf" />
        </linearGradient>
      </defs>
      <path fill="url(#kd-chevir-a)" d={CHEVIR_LOGO.blobA} />
      <path fill="url(#kd-chevir-b)" d={CHEVIR_LOGO.blobB} />
      <circle fill="url(#kd-chevir-dl)" cx="423.4" cy="594.3" r="57.5" />
      <circle fill="url(#kd-chevir-dr)" cx="656.6" cy="594.3" r="57.5" />
    </svg>
  );
}

export function ChevirHands({ className }: { className?: string }) {
  const motion = useMotionOK();
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas || !motion) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const n = CHEVIR_POSES[0].length;
    const cur = new Float32Array(n * 3);
    const set = (pose: number, next: number, t: number) => {
      const a = CHEVIR_POSES[pose], b = CHEVIR_POSES[next];
      for (let i = 0; i < n; i++) for (let k = 0; k < 3; k++) cur[i * 3 + k] = a[i][k] + (b[i][k] - a[i][k]) * t;
    };

    let w = 0, h = 0, dpr = 1, dist = 0, focal = 0, lift = 0;
    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      if (!w || !h) return;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      dist = distance(w / h);
      const tan = Math.tan((FOV * Math.PI) / 360);
      focal = h / 2 / tan;
      // Chevir's framing: the hands sit a little below the middle, under the tagline
      const half = dist * tan;
      lift = Math.max(0, half - K.halfExtents[1] * SCALE) * 0.6 - 2 * half * 0.34;
    };

    const draw = () => {
      if (!w || !h) return;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      const px = new Float32Array(n * 3);
      for (let i = 0; i < n; i++) {
        const x = (cur[i * 3] - K.center[0]) * SCALE;
        const y = (cur[i * 3 + 1] - K.center[1]) * SCALE + lift;
        const z = (cur[i * 3 + 2] - K.center[2]) * SCALE;
        const d = dist - z;
        px[i * 3] = w / 2 + (x * focal) / d;
        px[i * 3 + 1] = h / 2 - (y * focal) / d;
        px[i * 3 + 2] = focal / d;
      }
      ctx.lineWidth = 1;
      for (const [a, b] of CHEVIR_LINKS) {
        ctx.strokeStyle = a < 21 ? LEFT : RIGHT;
        ctx.beginPath();
        ctx.moveTo(px[a * 3], px[a * 3 + 1]);
        ctx.lineTo(px[b * 3], px[b * 3 + 1]);
        ctx.stroke();
      }
      for (let i = 0; i < n; i++) {
        ctx.fillStyle = i < 21 ? LEFT : RIGHT;
        ctx.beginPath();
        ctx.arc(px[i * 3], px[i * 3 + 1], 0.045 * L * SCALE * px[i * 3 + 2], 0, Math.PI * 2);
        ctx.fill();
      }
    };

    resize();
    set(0, 0, 0);
    draw();

    let raf = 0, visible = true;
    const t0 = performance.now();
    const cycle = CHEVIR_POSES.length * STEP + REST;
    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      if (!visible) return;
      const t = (now - t0) / 1000 - START;
      if (t < 0) return;
      const inCycle = t % cycle;
      const step = Math.floor(inCycle / STEP);
      if (step >= CHEVIR_POSES.length) set(0, 0, 0); // rest on the first pose
      else set(step, (step + 1) % CHEVIR_POSES.length, (inCycle - step * STEP) / STEP);
      draw();
    };
    raf = requestAnimationFrame(frame);
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
    });
    io.observe(canvas);
    const ro = new ResizeObserver(() => {
      resize();
      draw();
    });
    ro.observe(canvas);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
    };
  }, [motion]);

  // Reduced motion: Chevir's logo, as its own site shows then
  // (placed where the hands would be, below the tagline, not over the whole hero)
  if (!motion) {
    return (
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-[14%] top-[42%] z-0 flex items-center justify-center">
        <ChevirLogo className="h-full max-h-[8.5rem] w-auto" />
      </div>
    );
  }
  return <canvas ref={ref} className={className} aria-hidden />;
}
