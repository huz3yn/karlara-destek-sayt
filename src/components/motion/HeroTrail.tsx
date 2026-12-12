'use client';

import { useEffect, useRef } from 'react';
import { useMotionOK } from '@/components/a11y/A11yProvider';
import { useFinePointer } from '@/lib/hooks';

type Pt = { x: number; y: number; t: number };

/**
 * Signature moment of the hero: the visitor's own hand movement leaves a soft
 * trace, the way a signed sentence lives in the air for a moment. Mouse only;
 * when the pointer rests, a slow idle trajectory keeps the layer quietly alive.
 * Canvas is decorative (aria-hidden) and pauses off-screen.
 */
export function HeroTrail({ className }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const ok = useMotionOK();
  const fine = useFinePointer();

  useEffect(() => {
    if (!ok || !fine) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const LIFE = 1400; // ms a point stays visible
    let pts: Pt[] = [];
    let raf = 0;
    let visible = true;
    let lastMove = 0;
    let w = 0;
    let h = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      const r = canvas.getBoundingClientRect();
      w = r.width;
      h = r.height;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible && !raf) raf = requestAnimationFrame(draw);
    });
    io.observe(canvas);

    const host = canvas.parentElement!;
    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      lastMove = performance.now();
      pts.push({ x: e.clientX - r.left, y: e.clientY - r.top, t: lastMove });
    };
    host.addEventListener('pointermove', onMove);

    const strokeTrail = (now: number) => {
      if (pts.length < 3) return;
      for (let i = 1; i < pts.length - 1; i++) {
        const a = pts[i - 1];
        const b = pts[i];
        const c = pts[i + 1];
        const age = (now - b.t) / LIFE;
        const alpha = Math.max(0, 1 - age);
        ctx.beginPath();
        ctx.moveTo((a.x + b.x) / 2, (a.y + b.y) / 2);
        ctx.quadraticCurveTo(b.x, b.y, (b.x + c.x) / 2, (b.y + c.y) / 2);
        ctx.strokeStyle = `rgba(2, 91, 105, ${alpha * 0.55})`;
        ctx.lineWidth = 1 + alpha * 2.2;
        ctx.lineCap = 'round';
        ctx.stroke();
      }
      const head = pts[pts.length - 1];
      const headAlpha = Math.max(0, 1 - (now - head.t) / LIFE);
      ctx.beginPath();
      ctx.arc(head.x, head.y, 4.5, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(242, 169, 59, ${headAlpha})`;
      ctx.fill();
    };

    const draw = (now: number) => {
      raf = 0;
      if (!visible) return;
      ctx.clearRect(0, 0, w, h);
      // Idle: a slow lissajous path in the right half when the pointer rests
      if (now - lastMove > 2600) {
        const s = now / 2200;
        pts.push({
          x: w * 0.72 + Math.sin(s * 1.3) * w * 0.16,
          y: h * 0.52 + Math.sin(s * 2.1 + 0.6) * h * 0.2,
          t: now,
        });
      }
      pts = pts.filter((p) => now - p.t < LIFE);
      strokeTrail(now);
      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      host.removeEventListener('pointermove', onMove);
    };
  }, [ok, fine]);

  if (!ok || !fine) return null;
  return <canvas ref={canvasRef} aria-hidden data-decorative className={`pointer-events-none absolute inset-0 h-full w-full ${className ?? ''}`} />;
}
