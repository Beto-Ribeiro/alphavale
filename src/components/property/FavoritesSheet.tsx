import { useRef } from 'react';
import { Heart, Trash2, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import type { Property } from '../../types/property';
import { formatCurrencyBRL } from '../../lib/formatters';
import { useBodyScrollLock, useFocusTrap } from '../../hooks/useModalAccessibility';
import { ResponsiveImage } from '../ui/ResponsiveImage';

interface FavoritesSheetProps {
  open: boolean;
  favorites: Property[];
  onClose: () => void;
  onSelectProperty: (property: Property) => void;
  onRemoveFavorite: (propertyId: string) => void;
  onExploreCatalog: () => void;
}

export function FavoritesSheet({
  open,
  favorites,
  onClose,
  onSelectProperty,
  onRemoveFavorite,
  onExploreCatalog,
}: FavoritesSheetProps) {
  const sheetRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  useBodyScrollLock(open);
  useFocusTrap(open, sheetRef, onClose);

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-[var(--z-sheet)] flex items-end justify-center sm:items-center sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="favorites-sheet-title"
        >
          <motion.div
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            aria-hidden="true"
            className="fixed inset-0 bg-[var(--bg-overlay)] backdrop-blur-[2px]"
          />

          <motion.div
            ref={sheetRef}
            tabIndex={-1}
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 36 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 32 }}
            transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex max-h-[85dvh] w-full max-w-[520px] flex-col overflow-hidden rounded-t-[28px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] shadow-[var(--shadow-md)] sm:rounded-[24px]"
          >
            <div className="flex justify-center pt-3 sm:hidden" aria-hidden="true">
              <span className="h-1 w-10 rounded-full bg-[var(--border-strong)]" />
            </div>

            <div className="flex items-center justify-between border-b border-[var(--border-subtle)] px-5 py-3.5">
              <div>
                <h2
                  id="favorites-sheet-title"
                  className="font-display text-xl font-semibold text-[var(--text-primary)]"
                >
                  Imóveis salvos
                </h2>
                <p className="text-xs text-[var(--text-muted)]">
                  Guardados apenas neste aparelho, sem precisar de login.
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Fechar imóveis salvos"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--text-primary)] hover:bg-[var(--bg-surface-subtle)]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div
              className="flex-1 overflow-y-auto px-5 py-4"
              style={{
                paddingBottom: 'calc(1.25rem + env(safe-area-inset-bottom, 0px))',
              }}
            >
              {favorites.length > 0 ? (
                <ul className="space-y-2.5">
                  {favorites.map((item) => (
                    <li
                      key={item.id}
                      className="flex items-center gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-2"
                    >
                      <button
                        type="button"
                        onClick={() => {
                          onClose();
                          onSelectProperty(item);
                        }}
                        className="flex min-w-0 flex-1 items-center gap-3 text-left"
                      >
                        <div className="h-16 w-20 shrink-0 overflow-hidden rounded-xl bg-[var(--bg-surface-subtle)]">
                          <ResponsiveImage
                            baseUrl={item.images[0].url}
                            alt={item.images[0].alt}
                            sizes="100px"
                            className="h-full w-full"
                          />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-sm font-semibold text-[var(--text-primary)]">
                            {item.shortTitle}
                          </p>
                          <p className="truncate text-xs text-[var(--text-muted)]">
                            {item.neighborhood} · {item.city}
                          </p>
                          <p className="mt-0.5 text-xs font-bold text-[var(--accent-primary)] tabular-nums">
                            {formatCurrencyBRL(item.price, item.purpose)}
                          </p>
                        </div>
                      </button>

                      <button
                        type="button"
                        onClick={() => onRemoveFavorite(item.id)}
                        aria-label={`Remover ${item.shortTitle} dos salvos`}
                        className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-[var(--text-muted)] hover:bg-[var(--bg-surface-subtle)] hover:text-[var(--text-primary)]"
                      >
                        <Trash2 className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="py-8 text-center">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[var(--bg-surface-subtle)] text-[var(--text-secondary)]">
                    <Heart className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-3 font-display text-lg font-medium text-[var(--text-primary)]">
                    Nenhum imóvel salvo ainda
                  </h3>
                  <p className="mx-auto mt-1 max-w-[34ch] text-sm text-[var(--text-secondary)]">
                    Toque no coração em qualquer imóvel do catálogo para comparar opções depois.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onExploreCatalog();
                    }}
                    className="mt-5 inline-flex min-h-[44px] items-center rounded-full bg-[var(--accent-primary)] px-5 text-sm font-semibold text-[var(--accent-on-primary)]"
                  >
                    Ver imóveis
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
