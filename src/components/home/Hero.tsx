'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import { ArrowRight, ArrowDown } from 'lucide-react';
import { RevealText } from '@/components/motion/RevealText';
import { GestureLine } from '@/components/motion/GestureLine';
import { HeroTrail } from '@/components/motion/HeroTrail';
import { Magnetic } from '@/components/motion/Magnetic';
import { useMotionOK } from '@/components/a11y/A11yProvider';
import { useFinePointer } from '@/lib/hooks';
import { M } from '@/content/media';
import { site } from '@/content/site';

const ease = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const ok = useMotionOK();
  const fine = useFinePointer();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 60, damping: 20 });
  const sy = useSpring(my, { stiffness: 60, damping: 20 });
  // Three depths: back photo, front photo, gesture line
  const backX = useTransform(sx, (v) => v * -10);
  const backY = useTransform(sy, (v) => v * -8);
  const frontX = useTransform(sx, (v) => v * 18);
  const frontY = useTransform(sy, (v) => v * 14);
  const lineX = useTransform(sx, (v) => v * 28);
  const pointer = ok && fine;

  const fade = (delay: number) =>
    ok ? { initial: { opacity: 0, y: 18 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.9, delay, ease } } : {};

  return (
    <section
      className="relative isolate overflow-hidden"
      onPointerMove={(e) => {
        if (!pointer) return;
        const r = e.currentTarget.getBoundingClientRect();
        mx.set((e.clientX - r.left) / r.width - 0.5);
        my.set((e.clientY - r.top) / r.height - 0.5);
      }}
    >
      {/* Slow drifting colour field: the only ambient movement on the page */}
      <div aria-hidden data-decorative className="kd-drift pointer-events-none absolute -right-[20vw] top-[8vh] -z-10 h-[80vh] w-[80vh] rounded-full bg-aqua/50 blur-3xl" />
      <HeroTrail className="-z-[5]" />

      <div className="wrap grid-12 min-h-[100svh] content-center gap-y-12 pb-24 pt-[calc(var(--header-h)+2.5rem)] lg:pb-20">
        <div className="relative z-10 col-span-4 md:col-span-8 lg:col-span-7 lg:self-center">
          <motion.p {...fade(0.05)} className="text-body-sm font-medium text-petrol">
            {site.legalName}
          </motion.p>
          <RevealText
            as="h1"
            text={site.message}
            immediate
            delay={0.15}
            stagger={0.05}
            className="mt-6 max-w-[15ch] text-[clamp(2.6rem,1.2rem+4.6vw,5.9rem)] leading-[0.98] tracking-display"
          />
          <motion.p {...fade(0.75)} className="mt-8 max-w-[44ch] text-lead text-ink-soft">
            Eşitmə məhdudiyyətli insanların sosial və mədəni inteqrasiyasına dəstək veririk: işarət dili, təlim, sosial layihələr və maarifləndirmə ilə.
          </motion.p>
          <motion.div {...fade(0.9)} className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Magnetic>
              <Link href="/fealiyyetimiz" className="btn btn-primary w-full px-7 sm:w-auto">
                Fəaliyyətimizlə tanış olun
                <ArrowRight size={18} aria-hidden className="btn-icon" />
              </Link>
            </Magnetic>
            <Link href="/qosul" className="btn btn-secondary w-full px-7 sm:w-auto">
              Bizə qoşulun
            </Link>
          </motion.div>
          <motion.p {...fade(1.05)} className="mt-10 max-w-[48ch] border-l-2 border-amber pl-4 text-body-sm text-ink-soft">
            Birliyin yaratdığı{' '}
            <Link href="/layiheler/dogma-jest-dili" className="link font-semibold">Jestdili.az</Link>{' '}
            Azərbaycan dilində ilk onlayn jest dili lüğətidir.
          </motion.p>
        </div>

        <div className="relative col-span-4 md:col-span-8 lg:col-span-5 lg:self-center">
          <motion.div style={pointer ? { x: backX, y: backY } : undefined} className="relative ml-auto w-[88%] sm:w-[70%] lg:w-full">
            <motion.div
              className="relative aspect-[4/5] overflow-hidden rounded-[44%_44%_28px_28px/30%_30%_28px_28px] bg-mint"
              {...(ok
                ? {
                    initial: { clipPath: 'inset(100% 0% 0% 0%)' },
                    animate: { clipPath: 'inset(0% 0% 0% 0%)' },
                    transition: { duration: 1.3, delay: 0.2, ease: [0.65, 0, 0.35, 1] },
                  }
                : {})}
            >
              <motion.div
                className="absolute inset-0"
                {...(ok ? { initial: { scale: 1.18 }, animate: { scale: 1 }, transition: { duration: 1.8, delay: 0.2, ease } } : {})}
              >
                <Image
                  src={M.festivalApplause.src}
                  alt={M.festivalApplause.alt}
                  fill
                  priority
                  sizes="(min-width: 1080px) 40vw, (min-width: 600px) 70vw, 88vw"
                  className="object-cover"
                  style={{ objectPosition: '58% 50%' }}
                />
              </motion.div>
            </motion.div>
            <p className="mt-3 text-right text-[0.8125rem] text-ink-mute">Foto: {M.festivalApplause.context}</p>
          </motion.div>

          <motion.div
            style={pointer ? { x: frontX, y: frontY } : undefined}
            className="absolute -bottom-8 left-0 w-[46%] sm:w-[38%] lg:-left-[18%] lg:w-[52%]"
          >
            <motion.div
              className="relative aspect-[5/4] overflow-hidden rounded-[28px] border-[6px] border-paper bg-mint shadow-lift"
              {...(ok
                ? { initial: { opacity: 0, y: 40 }, animate: { opacity: 1, y: 0 }, transition: { duration: 1, delay: 0.9, ease } }
                : {})}
            >
              <Image
                src={M.festivalBlueDance.src}
                alt={M.festivalBlueDance.alt}
                fill
                sizes="(min-width: 1080px) 22vw, 40vw"
                className="object-cover"
                style={{ objectPosition: '50% 55%' }}
              />
            </motion.div>
          </motion.div>

          <motion.div style={pointer ? { x: lineX } : undefined} className="pointer-events-none absolute -left-[30%] top-[6%] w-[150%] text-petrol">
            <GestureLine name="sweep" strokeWidth={2.2} delay={1.1} duration={2.4} />
          </motion.div>
        </div>
      </div>

      <motion.a
        href="#missiya"
        {...fade(1.4)}
        className="group absolute bottom-6 left-[var(--gutter)] hidden items-center gap-3 text-[0.8125rem] font-medium text-ink-mute lg:flex xl:left-[max(var(--gutter),calc((100vw-1440px)/2+var(--gutter)))]"
      >
        Aşağı sürüşdürün
        <span className="relative grid h-11 w-7 place-items-start justify-center overflow-hidden rounded-pill border border-line-strong pt-2">
          <ArrowDown size={14} aria-hidden className="kd-scroll-cue text-petrol" />
        </span>
      </motion.a>
    </section>
  );
}
