import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { buildResponsiveImage } from '../../lib/formatters';

interface CinematicPreloaderProps {
  onComplete: () => void;
}

const PRELOADER_KEY = 'alphavale_preloader_seen_v1';

const PRELOADER_STACK = [
  {
    url: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c',
    alt: 'Casa térrea contemporânea',
    rotate: -4,
  },
  {
    url: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c',
    alt: 'Sala integrada com varanda',
    rotate: 3,
  },
  {
    url: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914',
    alt: 'Residência com jardim frontal',
    rotate: -2.5,
  },
  {
    url: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9',
    alt: 'Casa em condomínio com área externa',
    rotate: 2,
  },
  {
    url: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0',
    alt: 'Interior iluminado naturalmente',
    rotate: 0,
  },
];

export function CinematicPreloader({ onComplete }: CinematicPreloaderProps) {
  const prefersReduced = useReducedMotion();
  const [visible, setVisible] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    try {
      return window.sessionStorage.getItem(PRELOADER_KEY) !== '1';
    } catch {
      return true;
    }
  });
  const [step, setStep] = useState(0);
  const [expanding, setExpanding] = useState(false);

  const finish = () => {
    try {
      window.sessionStorage.setItem(PRELOADER_KEY, '1');
    } catch {
      // Ignora erro de storage
    }
    setVisible(false);
    onComplete();
  };

  useEffect(() => {
    if (!visible || prefersReduced) {
      if (visible && prefersReduced) {
        finish();
      } else if (!visible) {
        onComplete();
      }
      return;
    }

    const timers: number[] = [];

    PRELOADER_STACK.forEach((_, idx) => {
      timers.push(
        window.setTimeout(() => {
          setStep(idx + 1);
        }, 160 + idx * 240),
      );
    });

    timers.push(
      window.setTimeout(() => {
        setExpanding(true);
      }, 1580),
    );

    timers.push(
      window.setTimeout(() => {
        finish();
      }, 2150),
    );

    return () => {
      timers.forEach((t) => window.clearTimeout(t));
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [prefersReduced]);

  if (!visible || prefersReduced) return null;

  return (
    <AnimatePresence>
      <motion.div
        role="status"
        aria-live="polite"
        aria-label="Carregando apresentação da Alpha Vale Imobiliária"
        initial={{ opacity: 1 }}
        animate={{ opacity: expanding ? 0 : 1 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="fixed inset-0 z-[var(--z-preloader)] flex flex-col items-center justify-center bg-[var(--bg-canvas)] px-6"
      >
        <div className="mb-8 flex items-center gap-2.5 text-xs font-medium tracking-[0.16em] text-[var(--text-muted)] uppercase">
          <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-primary)]" aria-hidden="true" />
          <span>Alpha Vale · Taubaté</span>
        </div>

        <div className="relative aspect-[4/5] w-[62vw] max-w-[260px] sm:max-w-[300px]">
          {PRELOADER_STACK.map((item, idx) => {
            const isShown = step > idx;
            const isTop = idx === PRELOADER_STACK.length - 1;
            const { src } = buildResponsiveImage(item.url);

            return (
              <motion.div
                key={item.url}
                initial={{ opacity: 0, scale: 0.72, y: 24, rotate: item.rotate * 1.4 }}
                animate={
                  isShown
                    ? {
                        opacity: 1,
                        scale: expanding && isTop ? 1.14 : 1 - (PRELOADER_STACK.length - 1 - idx) * 0.02,
                        y: 0,
                        rotate: expanding ? 0 : item.rotate,
                      }
                    : { opacity: 0, scale: 0.72, y: 24 }
                }
                transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0 overflow-hidden rounded-[var(--radius-lg)] border border-[var(--border-subtle)] bg-[var(--bg-surface-subtle)] shadow-[var(--shadow-md)]"
                style={{ zIndex: idx + 1 }}
              >
                <img
                  src={src}
                  alt={item.alt}
                  loading="eager"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              </motion.div>
            );
          })}
        </div>

        <button
          type="button"
          onClick={finish}
          className="mt-8 min-h-[44px] rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-5 text-xs font-semibold text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
        >
          Pular abertura
        </button>
      </motion.div>
    </AnimatePresence>
  );
}
