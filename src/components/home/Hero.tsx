'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'motion/react';
import { ArrowRight, ArrowDown } from 'lucide-react';
import { RevealText } from '@/components/motion/RevealText';
import { SignalField } from '@/components/motion/SignalField';
import { useMotionOK } from '@/components/a11y/A11yProvider';
import { M } from '@/content/media';
import { site } from '@/content/site';

const ease = [0.22, 1, 0.36, 1] as const;

/**
 * Opening scene on the deep navy ground: the message on the left, two festival
 * photographs joined by the signal field on the right, a horizon line at the foot.
 * One entrance on load, nothing that follows the pointer.
 */
export function Hero() {
  const ok = useMotionOK();

  const fade = (delay: number) =>
    ok ? { initial: { opacity: 0, y: 18 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.9, delay, ease } } : {};

  return (
    <section
      data-tone="dark"
      className="ground-deep relative isolate overflow-hidden"
    >
      {/* Below 1080px the field sits low and faint, so no node lands on the text. */}
      <div aria-hidden className="absolute bottom-0 right-[-30%] -z-10 h-[45%] w-[110%] opacity-35 lg:inset-y-0 lg:right-[-6%] lg:h-auto lg:w-[78%] lg:opacity-100">
        <SignalField variant="hero" className="h-full w-full" delay={0.4} />
      </div>

      <div className="wrap grid-12 min-h-[100svh] content-center gap-y-12 pb-16 pt-[calc(var(--header-h)+2rem)] lg:pb-20">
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
            className="mt-6 max-w-[16ch] text-[clamp(2.125rem,1.4rem+2.6vw,3.75rem)] font-extrabold leading-[1.05] tracking-display text-white"
          />
          <motion.p {...fade(0.75)} className="mt-6 max-w-[46ch] text-lead text-white/80">
            Eşitmə məhdudiyyətli insanların sosial və mədəni inteqrasiyasına dəstək veririk: işarət dili, təlim, sosial layihələr və maarifləndirmə ilə.
          </motion.p>
          <motion.div {...fade(0.9)} className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Link href="/fealiyyetimiz" className="btn btn-light w-full px-7 sm:w-auto">
              Fəaliyyətimizlə tanış olun
              <ArrowRight size={18} aria-hidden className="btn-icon" />
            </Link>
            <Link href="/qosul" className="btn btn-ghost-light w-full px-7 sm:w-auto">
              Bizə qoşulun
            </Link>
          </motion.div>
          <motion.p {...fade(1.05)} className="mt-9 flex max-w-[50ch] items-start gap-4 text-body-sm text-white/75">
            <span aria-hidden className="mt-2.5 h-[2px] w-8 shrink-0 rounded-pill bg-signal" />
            <span>
              Birliyin yaratdığı{' '}
              <Link href="/layiheler/dogma-jest-dili" className="font-semibold text-sky underline decoration-sky/40 underline-offset-4 hover:decoration-sky">Jestdili.az</Link>{' '}
              Azərbaycan dilində ilk onlayn jest dili lüğətidir.
            </span>
          </motion.p>
        </div>

        {/* Photos only from 1080px: on phones and tablets the message stands alone. */}
        <div className="relative hidden lg:col-span-5 lg:block lg:self-center">
          <div className="relative ml-auto w-[78%]">
            <motion.div
              className="relative aspect-[5/6] overflow-hidden rounded-[32px] bg-navy-700 ring-1 ring-white/15"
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
                  loading="lazy"
                  fetchPriority="high"
                  sizes="(min-width: 1440px) 520px, 36vw"
                  className="object-cover"
                  style={{ objectPosition: '58% 50%' }}
                />
              </motion.div>
              <span aria-hidden className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-navy-950/75 to-transparent" />
              <p className="absolute bottom-4 right-5 text-[0.8125rem] text-white/90">Foto: {M.festivalApplause.context}</p>
            </motion.div>
          </div>

          <div className="absolute -bottom-8 -left-[6%] w-[46%]">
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
                loading="lazy"
                sizes="(min-width: 1440px) 300px, 21vw"
                className="object-cover"
                style={{ objectPosition: '50% 55%' }}
              />
            </motion.div>
            <span aria-hidden data-decorative className="absolute -right-3 -top-3 grid h-6 w-6 place-items-center rounded-full bg-sky/20">
              <span className="h-2.5 w-2.5 rounded-full bg-sky" />
            </span>
          </div>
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
