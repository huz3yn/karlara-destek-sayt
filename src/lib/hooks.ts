'use client';

import { useEffect, useState } from 'react';

export function useMediaQuery(query: string, initial = false) {
  const [matches, setMatches] = useState(initial);
  useEffect(() => {
    const mq = window.matchMedia(query);
    const update = () => setMatches(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, [query]);
  return matches;
}

/** Desktop with a mouse or trackpad: the only place cursor effects run */
export const useFinePointer = () => useMediaQuery('(hover: hover) and (pointer: fine) and (min-width: 1080px)');
