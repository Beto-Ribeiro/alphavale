import { useRef } from 'react';
import { Calendar, MessageCircle, Phone, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { BRAND_INFO } from '../../data/brand';
import { useBodyScrollLock, useFocusTrap } from '../../hooks/useModalAccessibility';

interface ContactSheetProps {
  open: boolean;
  onClose: () => void;
  onOpenContactSection: () => void;
}

export function ContactSheet({
  open,
  onClose,
  onOpenContactSection,
}: ContactSheetProps) {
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
          aria-labelledby="contact-sheet-title"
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
            className="relative z-10 w-full max-w-[460px] overflow-hidden rounded-t-[28px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] shadow-[var(--shadow-md)] sm:rounded-[24px]"
          >
            <div className="flex justify-center pt-3 sm:hidden" aria-hidden="true">
              <span className="h-1 w-10 rounded-full bg-[var(--border-strong)]" />
            </div>

            <div className="flex items-center justify-between border-b border-[var(--border-subtle)] px-5 py-3.5">
              <div>
                <h2
                  id="contact-sheet-title"
                  className="font-display text-xl font-semibold text-[var(--text-primary)]"
                >
                  Atendimento Alpha Vale
                </h2>
                <p className="text-xs text-[var(--text-muted)]">
                  Taubaté, SP · Demonstração comercial
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Fechar opções de contato"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--text-primary)] hover:bg-[var(--bg-surface-subtle)]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div
              className="space-y-2.5 px-5 py-4"
              style={{
                paddingBottom: 'calc(1.25rem + env(safe-area-inset-bottom, 0px))',
              }}
            >
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenContactSection();
                }}
                className="flex min-h-[54px] w-full items-center gap-3 rounded-2xl bg-[var(--accent-primary)] px-4 text-left text-[var(--accent-on-primary)] transition-colors hover:bg-[var(--accent-primary-hover)]"
              >
                <Calendar className="h-5 w-5 shrink-0" aria-hidden="true" />
                <div>
                  <span className="block text-sm font-semibold">
                    Solicitar visita ou enviar mensagem
                  </span>
                  <span className="block text-xs opacity-85">
                    Abrir formulário demonstrativo na página
                  </span>
                </div>
              </button>

              <div className="flex items-center gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-4 py-3.5">
                <MessageCircle className="h-5 w-5 shrink-0 text-[var(--accent-primary)]" aria-hidden="true" />
                <div>
                  <span className="block text-sm font-semibold text-[var(--text-primary)]">
                    WhatsApp comercial
                  </span>
                  <span className="block text-xs text-[var(--text-muted)]">
                    {BRAND_INFO.channels.whatsappLabel}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-4 py-3.5">
                <Phone className="h-5 w-5 shrink-0 text-[var(--accent-primary)]" aria-hidden="true" />
                <div>
                  <span className="block text-sm font-semibold text-[var(--text-primary)]">
                    Ligação direta
                  </span>
                  <span className="block text-xs text-[var(--text-muted)]">
                    {BRAND_INFO.channels.phoneLabel}
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
