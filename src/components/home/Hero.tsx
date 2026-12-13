'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import { ArrowRight, ArrowDown } from 'lucide-react';
import { RevealText } from '@/components/motion/RevealText';
import { SignalField } from '@/components/motion/SignalField';
import { Magnetic } from '@/components/motion/Magnetic';
import { useMotionOK } from '@/components/a11y/A11yProvider';
import { useFinePointer } from '@/lib/hooks';
import { M } from '@/content/media';
import { site } from '@/content/site';

const ease = [0.22, 1, 0.36, 1] as const;

/**
 * Opening scene on the deep navy ground: the message on the left, two festival
 * photographs joined by the signal field on the right, a horizon line at the foot.
 */
export function Hero() {
  const ok = useMotionOK();
  const fine = useFinePointer();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 60, damping: 20 });
  const sy = useSpring(my, { stiffness: 60, damping: 20 });
  const backX = useTransform(sx, (v) => v * -12);
  const backY = useTransform(sy, (v) => v * -8);
  const frontX = useTransform(sx, (v) => v * 18);
  const frontY = useTransform(sy, (v) => v * 14);
  const fieldX = useTransform(sx, (v) => v * 26);
  const fieldY = useTransform(sy, (v) => v * 18);
  const pointer = ok && fine;

  const fade = (delay: number) =>
    ok ? { initial: { opacity: 0, y: 18 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.9, delay, ease } } : {};

  return (
    <section
      data-tone="dark"
      className="ground-deep relative isolate overflow-hidden"
      onPointerMove={(e) => {
        if (!pointer) return;
        const r = e.currentTarget.getBoundingClientRect();
        mx.set((e.clientX - r.left) / r.width - 0.5);
        my.set((e.clientY - r.top) / r.height - 0.5);
      }}
    >
      <motion.div style={pointer ? { x: fieldX, y: fieldY } : undefined} className="absolute inset-y-0 right-[-12%] -z-10 w-[92%] lg:right-[-6%] lg:w-[78%]">
        <SignalField variant="hero" className="h-full w-full" delay={0.4} />
      </motion.div>

      <div className="wrap grid-12 min-h-[100svh] content-center gap-y-14 pb-28 pt-[calc(var(--header-h)+3rem)] lg:pb-24">
        <div className="relative z-10 col-span-4 md:col-span-8 lg:col-span-7 lg:self-center">
          <motion.p {...fade(0.05)} className="eyebrow on-dark">
            {site.legalName}
          </motion.p>
          <RevealText
            as="h1"
            text={site.message}
            immediate
            delay={0.15}
            stagger={0.05}
            className="mt-7 max-w-[16ch] text-[clamp(2.4rem,1.3rem+4.2vw,5.25rem)] font-extrabold leading-[1.03] tracking-display text-white"
          />
          <motion.p {...fade(0.75)} className="mt-8 max-w-[46ch] text-lead text-white/80">
            Eşitmə məhdudiyyətli insanların sosial və mədəni inteqrasiyasına dəstək veririk: işarət dili, təlim, sosial layihələr və maarifləndirmə ilə.
          </motion.p>
          <motion.div {...fade(0.9)} className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Magnetic>
              <Link href="/fealiyyetimiz" className="btn btn-light w-full px-7 sm:w-auto">
                Fəaliyyətimizlə tanış olun
                <ArrowRight size={18} aria-hidden className="btn-icon" />
              </Link>
            </Magnetic>
            <Link href="/qosul" className="btn btn-ghost-light w-full px-7 sm:w-auto">
              Bizə qoşulun
            </Link>
          </motion.div>
          <motion.p {...fade(1.05)} className="mt-12 flex max-w-[50ch] items-start gap-4 text-body-sm text-white/75">
            <span aria-hidden className="mt-2.5 h-[2px] w-8 shrink-0 rounded-pill bg-signal" />
            <span>
              Birliyin yaratdığı{' '}
              <Link href="/layiheler/dogma-jest-dili" className="font-semibold text-sky underline decoration-sky/40 underline-offset-4 hover:decoration-sky">Jestdili.az</Link>{' '}
              Azərbaycan dilində ilk onlayn jest dili lüğətidir.
            </span>
          </motion.p>
        </div>

        <div className="relative col-span-4 md:col-span-8 lg:col-span-5 lg:self-center">
          <motion.div style={pointer ? { x: backX, y: backY } : undefined} className="relative ml-auto w-[86%] sm:w-[68%] lg:w-full">
            <motion.div
              className="relative aspect-[4/5] overflow-hidden rounded-[32px] bg-navy-700 ring-1 ring-white/15"
              {...(ok
                ? {
                    initial: { clipPath: 'inset(100% 0% 0% 0% round 32px)' },
                    animate: { clipPath: 'inset(0% 0% 0% 0% round 32px)' },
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
              <span aria-hidden className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-navy-950/75 to-transparent" />
              <p className="absolute bottom-4 right-5 text-[0.8125rem] text-white/90">Foto: {M.festivalApplause.context}</p>
            </motion.div>
          </motion.div>

          <motion.div
            style={pointer ? { x: frontX, y: frontY } : undefined}
            className="absolute -bottom-10 left-0 w-[46%] sm:w-[38%] lg:-left-[16%] lg:w-[50%]"
          >
            <motion.div
              className="relative aspect-[5/4] overflow-hidden rounded-[22px] bg-navy-700 shadow-lift ring-4 ring-navy"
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
            <span aria-hidden data-decorative className="absolute -right-3 -top-3 grid h-6 w-6 place-items-center rounded-full bg-sky/20">
              <span className="h-2.5 w-2.5 rounded-full bg-sky" />
            </span>
          </motion.div>
        </div>
      </div>

      <div aria-hidden data-decorative className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-sky/50 to-transparent" />

      <motion.a
        href="#missiya"
        {...fade(1.4)}
        className="group absolute bottom-7 left-[var(--gutter)] hidden items-center gap-3 text-[0.8125rem] font-medium text-white/70 hover:text-white lg:flex xl:left-[max(var(--gutter),calc((100vw-1440px)/2+var(--gutter)))]"
      >
        <span className="relative grid h-11 w-7 place-items-start justify-center overflow-hidden rounded-pill border border-white/30 pt-2">
          <ArrowDown size={14} aria-hidden className="kd-scroll-cue text-sky" />
        </span>
        Aşağı sürüşdürün
      </motion.a>
    </section>
  );
}
