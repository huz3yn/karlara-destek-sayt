'use client';

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { MotionConfig, useReducedMotion } from 'motion/react';
import { applyPrefs, defaultPrefs, PREFS_KEY, type A11yPrefs } from './prefs';

type Ctx = {
  prefs: A11yPrefs;
  setPref: <K extends keyof A11yPrefs>(key: K, value: A11yPrefs[K]) => void;
  reset: () => void;
  /** true when either the OS or the toolbar asks for reduced motion */
  reduceMotion: boolean;
  systemReduce: boolean;
};

const A11yContext = createContext<Ctx | null>(null);

export function A11yProvider({ children }: { children: React.ReactNode }) {
  const [prefs, setPrefs] = useState<A11yPrefs>(defaultPrefs);
  // The server cannot know the visitor's motion setting, so the first client render must assume the
  // same as the server ("no"); otherwise every motion component hydrates against different HTML and
  // React rebuilds the page. The real setting applies right after mount (CSS already honours it).
  const [hydrated, setHydrated] = useState(false);
  const osReduce = useReducedMotion() ?? false;
  const systemReduce = hydrated && osReduce;

  useEffect(() => {
    setHydrated(true);
  }, []);

  useEffect(() => {
    try {
      const saved = { ...defaultPrefs, ...JSON.parse(localStorage.getItem(PREFS_KEY) || '{}') };
      setPrefs(saved);
      // Switching the language re-renders <html> without the data-* attributes the head script set: restore them
      applyPrefs(saved);
    } catch {
      /* storage blocked: defaults stay */
    }
  }, []);

  const persist = useCallback((next: A11yPrefs) => {
    applyPrefs(next);
    try {
      localStorage.setItem(PREFS_KEY, JSON.stringify(next));
    } catch {
      /* private mode: settings last for this visit only */
    }
  }, []);

  const setPref = useCallback<Ctx['setPref']>(
    (key, value) => {
      setPrefs((prev) => {
        const next = { ...prev, [key]: value };
        persist(next);
        return next;
      });
    },
    [persist],
  );

  const reset = useCallback(() => {
    setPrefs(defaultPrefs);
    persist(defaultPrefs);
  }, [persist]);

  const reduceMotion = systemReduce || prefs.motion === 'reduce';
  const value = useMemo(() => ({ prefs, setPref, reset, reduceMotion, systemReduce }), [prefs, setPref, reset, reduceMotion, systemReduce]);

  return (
    <A11yContext.Provider value={value}>
      <MotionConfig reducedMotion={reduceMotion ? 'always' : 'never'}>{children}</MotionConfig>
    </A11yContext.Provider>
  );
}

export function useA11y() {
  const ctx = useContext(A11yContext);
  if (!ctx) throw new Error('useA11y must be used inside A11yProvider');
  return ctx;
}

/** For scroll-linked and pointer effects that MotionConfig cannot switch off on its own. */
export function useMotionOK() {
  const ctx = useContext(A11yContext);
  return ctx ? !ctx.reduceMotion : false;
}
