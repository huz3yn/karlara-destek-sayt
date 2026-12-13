'use client';

import { useId, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { alphabet, jestdiliLinks } from '@/content/sign-language';
import { cx } from '@/lib/format';

/**
 * Type a name and see it split into the letters of the finger alphabet.
 * It does not draw the handshapes (we do not invent signs); each letter's
 * real handshape is on Jestdili.az, which the panel links to.
 */
export function AlphabetExplorer() {
  const uid = useId();
  const [name, setName] = useState('');
  const letters = useMemo(() => {
    const upper = name.toLocaleUpperCase('az');
    return Array.from(upper).filter((ch) => alphabet.includes(ch));
  }, [name]);
  const used = new Set(letters);
  const skipped = Array.from(name.replace(/\s/g, '')).length - letters.length;

  return (
    <div className="grid-12 gap-y-10">
      <div className="col-span-4 md:col-span-8 lg:col-span-5">
        <label htmlFor={`${uid}-name`} className="field-label">Adınızı yazın</label>
        <input
          id={`${uid}-name`}
          type="text"
          value={name}
          maxLength={24}
          autoComplete="given-name"
          onChange={(e) => setName(e.target.value)}
          className="field mt-2 font-display font-semibold text-h4"
          aria-describedby={`${uid}-hint`}
        />
        <p id={`${uid}-hint`} className="field-hint">Barmaq əlifbası ilə adınızı neçə işarə ilə göstərəcəyinizi görün.</p>

        <div className="mt-8 min-h-[120px]" aria-live="polite">
          {letters.length > 0 ? (
            <>
              <ol className="flex flex-wrap gap-2" aria-label="Adınızın hərfləri">
                <AnimatePresence initial={false}>
                  {letters.map((ch, i) => (
                    <motion.li
                      key={`${ch}-${i}`}
                      layout
                      initial={{ opacity: 0, y: 12, scale: 0.9 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                      className="grid h-16 w-14 place-items-center rounded bg-ocean font-display font-semibold text-h3 text-white"
                    >
                      {ch}
                    </motion.li>
                  ))}
                </AnimatePresence>
              </ol>
              <p className="mt-4 text-body-sm text-ink-soft">
                {letters.length} hərf, yəni {letters.length} barmaq işarəsi.
                {skipped > 0 && ' Azərbaycan əlifbasında olmayan simvollar sayılmadı.'}
              </p>
            </>
          ) : (
            <p className="text-body-sm text-ink-mute">Hərflər burada görünəcək.</p>
          )}
        </div>

        <a href={jestdiliLinks.alphabet} target="_blank" rel="noopener noreferrer" className="btn btn-primary mt-6 px-6">
          Hərflərin işarələrini Jestdili.az-da görün <ArrowUpRight size={18} aria-hidden />
          <span className="sr-only">(yeni pəncərədə açılır)</span>
        </a>
      </div>

      <div className="col-span-4 md:col-span-8 lg:col-span-6 lg:col-start-7">
        <p className="text-body-sm text-ink-soft" id={`${uid}-grid`}>Azərbaycan əlifbasının 32 hərfi. Adınızda olanlar işıqlanır.</p>
        <ul aria-labelledby={`${uid}-grid`} className="mt-4 grid grid-cols-6 gap-1.5 sm:grid-cols-8">
          {alphabet.map((ch) => (
            <li
              key={ch}
              className={cx(
                'grid aspect-square place-items-center rounded-sm border font-display font-semibold text-h4 transition-colors duration-300',
                used.has(ch) ? 'border-ocean bg-sky text-navy' : 'border-line text-ink-mute',
              )}
            >
              {ch}
              {used.has(ch) && <span className="sr-only"> (adınızda var)</span>}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
