import { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import type { Property } from '../types/property';
import {
  buildResponsiveImage,
  formatCurrencyBRL,
  formatTypeLabel,
} from '../lib/formatters';
import { Carousel, type CarouselShot } from '../components/motion/Carousel';
import { MotionSection } from '../components/motion/MotionSection';

interface FeaturedCarouselProps {
  properties: Property[];
  onSelectProperty: (property: Property) => void;
}

export function FeaturedCarousel({
  properties,
  onSelectProperty,
}: FeaturedCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [stepTrigger, setStepTrigger] = useState({ seq: 0, delta: 0 });

  const shots = useMemo<CarouselShot[]>(
    () =>
      properties.map((item) => ({
        name: item.slug,
        src: buildResponsiveImage(item.images[0].url).src,
        tag: formatTypeLabel(item.type),
        location: `${item.neighborhood}, ${item.city}`,
        title: item.shortTitle,
      })),
    [properties],
  );

  if (properties.length === 0) return null;

  const activeProperty = properties[activeIndex] ?? properties[0];

  const step = (delta: number) => {
    setStepTrigger((prev) => ({ seq: prev.seq + 1, delta }));
  };

  return (
    <MotionSection
      id="destaques"
      ariaLabelledBy="featured-heading"
      className="overflow-x-clip py-10 min-[840px]:py-16"
    >
      <div className="container-editorial">
        <div className="mb-4 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold tracking-[0.06em] text-[var(--text-muted)] uppercase">
              Empreendimentos e residências · Exemplo
            </p>
            <h2
              id="featured-heading"
              className="mt-1 font-display text-[clamp(1.65rem,4vw,2.4rem)] font-medium text-[var(--text-primary)]"
            >
              Seleção em destaque
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <span className="mr-1 text-xs font-semibold text-[var(--text-muted)] tabular-nums">
              {String(activeIndex + 1).padStart(2, '0')} /{' '}
              {String(properties.length).padStart(2, '0')}
            </span>
            <button
              type="button"
              onClick={() => step(-1)}
              aria-label="Imóvel anterior em destaque"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--bg-surface-subtle)]"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => step(1)}
              aria-label="Próximo imóvel em destaque"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--bg-surface-subtle)]"
            >
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Palco giratório Bencho adaptado de forma responsiva sem overflow horizontal */}
        <div className="flex flex-col items-center">
          <div className="relative flex h-[250px] w-full items-center justify-center min-[400px]:h-[290px] sm:h-[360px]">
            <div className="origin-center scale-[0.64] min-[375px]:scale-[0.72] min-[430px]:scale-[0.82] sm:scale-100 min-[1024px]:scale-[1.12]">
              <Carousel
                items={shots}
                orbit={146}
                depth={95}
                corner={20}
                float={14}
                sink={48}
                settle={52}
                stepTrigger={stepTrigger}
                onFrontChange={setActiveIndex}
                onSelectIndex={(idx) => {
                  const target = properties[idx];
                  if (target) onSelectProperty(target);
                }}
              />
            </div>
          </div>

          {/* Ficha de leitura do imóvel em foco + botão acessível */}
          <div className="mt-3 flex w-full max-w-[640px] flex-col gap-3 rounded-[20px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 shadow-[var(--shadow-xs)] sm:flex-row sm:items-center sm:justify-between">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold">
                <span className="rounded-full bg-[var(--accent-warm-soft)] px-2.5 py-0.5 text-[var(--accent-warm)]">
                  {formatTypeLabel(activeProperty.type)}
                </span>
                <span className="text-[var(--text-muted)]">
                  {activeProperty.neighborhood} · {activeProperty.city}
                </span>
              </div>
              <h3 className="mt-1 truncate font-display text-lg font-medium text-[var(--text-primary)]">
                {activeProperty.shortTitle}
              </h3>
              <p className="mt-0.5 text-xs text-[var(--text-secondary)] line-clamp-1">
                {activeProperty.shortCall}
              </p>
            </div>

            <div className="flex shrink-0 items-center justify-between gap-3 sm:flex-col sm:items-end">
              <span className="text-base font-bold text-[var(--accent-warm)] tabular-nums">
                {formatCurrencyBRL(activeProperty.price, activeProperty.purpose)}
              </span>
              <button
                type="button"
                onClick={() => onSelectProperty(activeProperty)}
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full bg-[var(--accent-primary)] px-4 text-xs font-semibold text-[var(--accent-on-primary)] transition-colors hover:bg-[var(--accent-primary-hover)]"
              >
                <span>Mais detalhes</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </MotionSection>
  );
}
