import { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  Bath,
  BedDouble,
  Car,
  ChevronLeft,
  ChevronRight,
  Heart,
  MapPin,
  Maximize2,
  X,
} from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import type { Property } from '../../types/property';
import {
  formatCondoFee,
  formatCurrencyBRL,
  formatPurposeLabel,
  formatTypeLabel,
} from '../../lib/formatters';
import { useBodyScrollLock, useFocusTrap } from '../../hooks/useModalAccessibility';
import { ResponsiveImage } from '../ui/ResponsiveImage';

interface PropertyDetailsProps {
  property: Property | null;
  isFavorite: boolean;
  onToggleFavorite: (propertyId: string) => void;
  onClose: () => void;
  onScheduleVisit: (property: Property) => void;
}

export function PropertyDetails({
  property,
  isFavorite,
  onToggleFavorite,
  onClose,
  onScheduleVisit,
}: PropertyDetailsProps) {
  const modalRef = useRef<HTMLDivElement>(null);
  const touchStartXRef = useRef<number | null>(null);
  const [imageIndex, setImageIndex] = useState(0);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    setImageIndex(0);
  }, [property?.id]);

  useBodyScrollLock(Boolean(property));
  useFocusTrap(Boolean(property), modalRef, onClose);

  const images = property?.images ?? [];
  const totalImages = images.length;

  useEffect(() => {
    if (!property || totalImages <= 1) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') {
        setImageIndex((prev) => (prev + 1) % totalImages);
      } else if (e.key === 'ArrowLeft') {
        setImageIndex((prev) => (prev - 1 + totalImages) % totalImages);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [property, totalImages]);

  if (!property) return null;

  const condoLabel = formatCondoFee(property.condoFee);

  return (
    <AnimatePresence>
      <div
        className="fixed inset-0 z-[var(--z-modal)] flex items-end justify-center bg-[var(--bg-overlay)] backdrop-blur-[2px] min-[840px]:items-center min-[840px]:p-6"
        role="dialog"
        aria-modal="true"
        aria-labelledby="property-detail-title"
      >
        <motion.div
          ref={modalRef}
          tabIndex={-1}
          initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="relative flex h-[100dvh] w-full flex-col overflow-hidden bg-[var(--bg-canvas)] min-[840px]:h-auto min-[840px]:max-h-[90dvh] min-[840px]:max-w-[960px] min-[840px]:rounded-[24px] min-[840px]:border min-[840px]:border-[var(--border-subtle)] min-[840px]:shadow-[var(--shadow-md)]"
        >
          {/* Barra superior do detalhe */}
          <div className="flex h-14 shrink-0 items-center justify-between border-b border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 sm:px-5">
            <button
              type="button"
              onClick={onClose}
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full px-2.5 text-sm font-semibold text-[var(--text-primary)] hover:bg-[var(--bg-surface-subtle)]"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Voltar ao catálogo</span>
            </button>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => onToggleFavorite(property.id)}
                aria-label={
                  isFavorite ? 'Remover dos salvos' : 'Salvar imóvel nos favoritos'
                }
                aria-pressed={isFavorite}
                className={`inline-flex h-11 items-center gap-1.5 rounded-full border px-3.5 text-xs font-semibold transition-colors ${
                  isFavorite
                    ? 'border-[var(--accent-primary)] bg-[var(--accent-primary)] text-[var(--accent-on-primary)]'
                    : 'border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--text-primary)] hover:bg-[var(--bg-surface-subtle)]'
                }`}
              >
                <Heart
                  className={`h-4 w-4 ${isFavorite ? 'fill-current' : ''}`}
                  aria-hidden="true"
                />
                <span className="hidden sm:inline">
                  {isFavorite ? 'Salvo' : 'Salvar'}
                </span>
              </button>

              <button
                type="button"
                onClick={onClose}
                aria-label="Fechar detalhes do imóvel"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--text-primary)] hover:bg-[var(--bg-surface-subtle)]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Conteúdo rolável */}
          <div className="flex-1 overflow-y-auto pb-28 min-[840px]:pb-8">
            {/* Galeria com swipe + controles visíveis */}
            <div
              className="relative aspect-[16/11] w-full overflow-hidden bg-[var(--bg-surface-subtle)] sm:aspect-[16/9]"
              onTouchStart={(e) => {
                touchStartXRef.current = e.touches[0]?.clientX ?? null;
              }}
              onTouchEnd={(e) => {
                if (touchStartXRef.current === null || totalImages <= 1) return;
                const endX = e.changedTouches[0]?.clientX ?? touchStartXRef.current;
                const delta = endX - touchStartXRef.current;
                if (delta < -42) {
                  setImageIndex((prev) => (prev + 1) % totalImages);
                } else if (delta > 42) {
                  setImageIndex((prev) => (prev - 1 + totalImages) % totalImages);
                }
                touchStartXRef.current = null;
              }}
            >
              <ResponsiveImage
                baseUrl={images[imageIndex]?.url ?? ''}
                alt={images[imageIndex]?.alt ?? property.title}
                priority
                sizes="(max-width: 840px) 100vw, 960px"
                className="h-full w-full"
              />

              {totalImages > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setImageIndex((prev) => (prev - 1 + totalImages) % totalImages)
                    }
                    aria-label="Foto anterior"
                    className="absolute top-1/2 left-3 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-black/55 text-white backdrop-blur-xs transition-colors hover:bg-black/75"
                  >
                    <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setImageIndex((prev) => (prev + 1) % totalImages)}
                    aria-label="Próxima foto"
                    className="absolute top-1/2 right-3 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-black/55 text-white backdrop-blur-xs transition-colors hover:bg-black/75"
                  >
                    <ChevronRight className="h-5 w-5" aria-hidden="true" />
                  </button>

                  <span className="absolute right-3 bottom-3 rounded-full bg-black/60 px-3 py-1 text-xs font-semibold text-white tabular-nums">
                    {imageIndex + 1} / {totalImages}
                  </span>
                </>
              )}
            </div>

            {/* Miniaturas clicáveis */}
            {totalImages > 1 && (
              <div className="flex gap-2 overflow-x-auto border-b border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-2.5 sm:px-6">
                {images.map((img, idx) => (
                  <button
                    key={img.url}
                    type="button"
                    onClick={() => setImageIndex(idx)}
                    aria-label={`Ver foto ${idx + 1} de ${totalImages}`}
                    aria-current={idx === imageIndex ? 'true' : undefined}
                    className={`h-14 w-20 shrink-0 overflow-hidden rounded-lg border-2 transition-all ${
                      idx === imageIndex
                        ? 'border-[var(--accent-primary)]'
                        : 'border-transparent opacity-70 hover:opacity-100'
                    }`}
                  >
                    <ResponsiveImage
                      baseUrl={img.url}
                      alt={img.alt}
                      sizes="96px"
                      className="h-full w-full"
                    />
                  </button>
                ))}
              </div>
            )}

            {/* Corpo informativo */}
            <div className="mx-auto max-w-[820px] px-4 py-6 sm:px-6">
              <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
                <span className="rounded-full bg-[var(--accent-primary-soft)] px-3 py-1 text-[var(--accent-primary)]">
                  {formatPurposeLabel(property.purpose)}
                </span>
                <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1 text-[var(--text-secondary)]">
                  {formatTypeLabel(property.type)}
                </span>
                <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface-subtle)] px-3 py-1 text-[var(--accent-warm)]">
                  Imóvel demonstrativo
                </span>
              </div>

              <h1
                id="property-detail-title"
                className="mt-3 font-display text-[clamp(1.6rem,4vw,2.25rem)] font-medium leading-tight text-[var(--text-primary)]"
              >
                {property.title}
              </h1>

              <p className="mt-2 inline-flex items-center gap-1.5 text-sm text-[var(--text-secondary)]">
                <MapPin className="h-4 w-4 text-[var(--accent-primary)]" aria-hidden="true" />
                <span>
                  {property.neighborhood}, {property.city} - SP
                  {property.developmentName ? ` · ${property.developmentName}` : ''}
                </span>
              </p>

              {/* Valor e specs */}
              <div className="mt-5 grid grid-cols-1 gap-4 rounded-[var(--radius-lg)] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 sm:grid-cols-[1fr_auto] sm:items-center sm:p-5">
                <div>
                  <p className="text-xs font-medium text-[var(--text-muted)]">
                    Valor ilustrativo de apresentação
                  </p>
                  <p className="mt-0.5 text-2xl font-bold text-[var(--accent-primary)] tabular-nums sm:text-3xl">
                    {formatCurrencyBRL(property.price, property.purpose)}
                  </p>
                  {property.priceNote && (
                    <p className="mt-0.5 text-xs text-[var(--text-secondary)]">
                      {property.priceNote}
                    </p>
                  )}
                  {condoLabel && (
                    <p className="mt-0.5 text-xs text-[var(--text-secondary)] tabular-nums">
                      Condomínio estimado: {condoLabel}
                    </p>
                  )}
                </div>

                <div className="hidden min-[840px]:block">
                  <button
                    type="button"
                    onClick={() => onScheduleVisit(property)}
                    className="inline-flex min-h-[48px] items-center justify-center rounded-full bg-[var(--accent-primary)] px-6 text-sm font-semibold text-[var(--accent-on-primary)] transition-colors hover:bg-[var(--accent-primary-hover)]"
                  >
                    Solicitar atendimento
                  </button>
                </div>
              </div>

              {/* Grade de características */}
              <div className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3">
                  <BedDouble className="h-4 w-4 text-[var(--text-muted)]" aria-hidden="true" />
                  <p className="mt-1.5 text-sm font-semibold text-[var(--text-primary)] tabular-nums">
                    {property.bedrooms > 0 ? `${property.bedrooms} quartos` : 'Lote / terreno'}
                  </p>
                </div>
                <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3">
                  <Bath className="h-4 w-4 text-[var(--text-muted)]" aria-hidden="true" />
                  <p className="mt-1.5 text-sm font-semibold text-[var(--text-primary)] tabular-nums">
                    {property.bathrooms > 0 ? `${property.bathrooms} banheiros` : 'Sem edificação'}
                  </p>
                </div>
                <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3">
                  <Car className="h-4 w-4 text-[var(--text-muted)]" aria-hidden="true" />
                  <p className="mt-1.5 text-sm font-semibold text-[var(--text-primary)] tabular-nums">
                    {property.parking > 0 ? `${property.parking} vagas` : 'Uso livre'}
                  </p>
                </div>
                <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3">
                  <Maximize2 className="h-4 w-4 text-[var(--text-muted)]" aria-hidden="true" />
                  <p className="mt-1.5 text-sm font-semibold text-[var(--text-primary)] tabular-nums">
                    {property.areaSqm} m²
                  </p>
                </div>
              </div>

              {/* Descrição e diferenciais */}
              <div className="mt-6 space-y-4">
                <div>
                  <h2 className="font-display text-lg font-medium text-[var(--text-primary)]">
                    Sobre o espaço
                  </h2>
                  <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {property.description}
                  </p>
                </div>

                <div>
                  <h2 className="font-display text-lg font-medium text-[var(--text-primary)]">
                    Pontos de destaque
                  </h2>
                  <ul className="mt-2 space-y-1.5 text-sm text-[var(--text-secondary)]">
                    {property.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-primary)]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <p className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-subtle)] p-3.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                  Aviso de demonstração: este imóvel, suas fotos e valores são ilustrativos para apresentar a experiência digital da Alpha Vale Imobiliária em Taubaté. Canais oficiais e carteira real entram após aprovação.
                </p>
              </div>
            </div>
          </div>

          {/* Barra contextual fixa no mobile substituindo a barra global */}
          <div
            className="fixed inset-x-0 bottom-0 z-20 flex items-center justify-between gap-3 border-t border-[var(--border-subtle)] bg-[var(--bg-surface-nav)] px-4 pt-3 backdrop-blur-md min-[840px]:hidden"
            style={{
              paddingBottom: 'calc(0.75rem + env(safe-area-inset-bottom, 0px))',
            }}
          >
            <div>
              <span className="block text-[11px] font-medium text-[var(--text-muted)]">
                Valor demonstrativo
              </span>
              <span className="text-base font-bold text-[var(--accent-primary)] tabular-nums">
                {formatCurrencyBRL(property.price, property.purpose)}
              </span>
            </div>

            <button
              type="button"
              onClick={() => onScheduleVisit(property)}
              className="inline-flex min-h-[46px] items-center justify-center rounded-full bg-[var(--accent-primary)] px-5 text-sm font-semibold text-[var(--accent-on-primary)]"
            >
              Solicitar visita
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
