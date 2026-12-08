import { useRef, useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useReducedMotion } from 'motion/react';
import type { Property } from '../types/property';
import { formatCurrencyBRL, formatTypeLabel } from '../lib/formatters';
import { MotionSection } from '../components/motion/MotionSection';
import { ResponsiveImage } from '../components/ui/ResponsiveImage';

interface FeaturedCarouselProps {
  properties: Property[];
  onSelectProperty: (property: Property) => void;
}

/**
 * Carrossel em arco cilíndrico suave inspirado no vídeo "Cylindrical Carousel":
 * no desktop aplica inclinação côncava sutil por distância do índice central;
 * no mobile usa rolagem horizontal tátil com snap e controles acessíveis.
 */
export function FeaturedCarousel({
  properties,
  onSelectProperty,
}: FeaturedCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const mobileTrackRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  if (properties.length === 0) return null;

  const total = properties.length;

  const goTo = (nextIndex: number) => {
    const wrapped = (nextIndex + total) % total;
    setActiveIndex(wrapped);

    const track = mobileTrackRef.current;
    if (track) {
      const child = track.children[wrapped] as HTMLElement | undefined;
      child?.scrollIntoView({
        behavior: prefersReduced ? 'auto' : 'smooth',
        inline: 'center',
        block: 'nearest',
      });
    }
  };

  return (
    <MotionSection
      id="destaques"
      ariaLabelledBy="featured-heading"
      className="py-10 min-[840px]:py-16"
    >
      <div className="container-editorial">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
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
              {String(activeIndex + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
            </span>
            <button
              type="button"
              onClick={() => goTo(activeIndex - 1)}
              aria-label="Imóvel anterior em destaque"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--bg-surface-subtle)]"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => goTo(activeIndex + 1)}
              aria-label="Próximo imóvel em destaque"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--bg-surface-subtle)]"
            >
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Mobile / Tablet: Track horizontal com swipe e snap */}
        <div
          ref={mobileTrackRef}
          onScroll={(e) => {
            const el = e.currentTarget;
            const center = el.scrollLeft + el.clientWidth / 2;
            let closestIdx = 0;
            let closestDist = Number.POSITIVE_INFINITY;
            Array.from(el.children).forEach((child, idx) => {
              const node = child as HTMLElement;
              const childCenter = node.offsetLeft + node.offsetWidth / 2;
              const dist = Math.abs(center - childCenter);
              if (dist < closestDist) {
                closestDist = dist;
                closestIdx = idx;
              }
            });
            setActiveIndex(closestIdx);
          }}
          className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-3.5 overflow-x-auto px-4 pb-2 min-[840px]:hidden"
        >
          {properties.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectProperty(item)}
              className={`group relative w-[78vw] max-w-[320px] shrink-0 snap-center overflow-hidden rounded-[var(--radius-lg)] border bg-[var(--bg-surface)] text-left transition-all duration-300 ${
                idx === activeIndex
                  ? 'border-[var(--border-strong)] shadow-[var(--shadow-md)]'
                  : 'border-[var(--border-subtle)] opacity-90'
              }`}
            >
              <div className="relative aspect-[4/5] w-full overflow-hidden bg-[var(--bg-surface-subtle)]">
                <ResponsiveImage
                  baseUrl={item.images[0].url}
                  alt={item.images[0].alt}
                  sizes="80vw"
                  className="h-full w-full transition-transform duration-500 group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent"
                />
                <div className="absolute inset-x-0 bottom-0 p-4 text-white">
                  <div className="mb-1.5 flex items-center gap-2 text-[11px] font-medium text-white/85">
                    <span className="rounded-full bg-white/15 px-2.5 py-0.5 backdrop-blur-xs">
                      {formatTypeLabel(item.type)}
                    </span>
                    <span>Exemplo</span>
                  </div>
                  <h3 className="font-display text-lg font-medium leading-snug">
                    {item.shortTitle}
                  </h3>
                  <p className="mt-0.5 text-xs text-white/80">
                    {item.neighborhood} · {item.city}
                  </p>
                  <p className="mt-2 text-sm font-semibold tabular-nums">
                    {formatCurrencyBRL(item.price, item.purpose)}
                  </p>
                </div>
              </div>
            </button>
          ))}
        </div>

        {/* Desktop: Palco cilíndrico côncavo (>= 840px) */}
        <div
          className="relative hidden min-[840px]:block overflow-hidden py-4"
          style={{ perspective: '1300px' }}
        >
          <div className="relative mx-auto flex h-[430px] max-w-[1160px] items-center justify-center">
            {properties.map((item, idx) => {
              let offset = idx - activeIndex;
              if (offset > total / 2) offset -= total;
              if (offset < -total / 2) offset += total;

              const abs = Math.abs(offset);
              const isVisible = abs <= 2;
              const isCenter = offset === 0;

              const translateX = offset * 248;
              const translateZ = prefersReduced ? 0 : abs === 0 ? 30 : abs === 1 ? -45 : -130;
              const rotateY = prefersReduced ? 0 : offset * -14;
              const scale = isCenter ? 1 : abs === 1 ? 0.9 : 0.8;
              const opacity = !isVisible ? 0 : isCenter ? 1 : abs === 1 ? 0.86 : 0.56;

              return (
                <button
                  key={item.id}
                  type="button"
                  aria-hidden={!isVisible}
                  tabIndex={isVisible ? 0 : -1}
                  onClick={() => (isCenter ? onSelectProperty(item) : goTo(idx))}
                  style={{
                    transform: `translate3d(${translateX}px, 0, ${translateZ}px) rotateY(${rotateY}deg) scale(${scale})`,
                    opacity,
                    zIndex: 10 - abs,
                    pointerEvents: isVisible ? 'auto' : 'none',
                  }}
                  className={`group absolute h-[400px] w-[280px] overflow-hidden rounded-[24px] border bg-[var(--bg-surface)] text-left transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    isCenter
                      ? 'border-[var(--border-strong)] shadow-[var(--shadow-md)]'
                      : 'border-[var(--border-subtle)] shadow-[var(--shadow-sm)]'
                  }`}
                >
                  <div className="relative h-full w-full overflow-hidden">
                    <ResponsiveImage
                      baseUrl={item.images[0].url}
                      alt={item.images[0].alt}
                      sizes="300px"
                      className="h-full w-full transition-transform duration-500 group-hover:scale-105"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent"
                    />
                    <div className="absolute inset-x-0 top-0 flex items-center justify-between p-4 text-[11px] font-medium text-white">
                      <span className="rounded-full bg-black/40 px-2.5 py-1 backdrop-blur-xs">
                        {formatTypeLabel(item.type)}
                      </span>
                      <span className="rounded-full bg-black/40 px-2.5 py-1 backdrop-blur-xs">
                        Exemplo
                      </span>
                    </div>

                    <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                      <h3 className="font-display text-xl font-medium leading-snug">
                        {item.shortTitle}
                      </h3>
                      <p className="mt-1 text-xs text-white/80">
                        {item.neighborhood} · {item.city}
                      </p>
                      <p className="mt-2 text-xs leading-relaxed text-white/85 line-clamp-2">
                        {item.shortCall}
                      </p>
                      <div className="mt-3 flex items-center justify-between border-t border-white/20 pt-3">
                        <span className="text-sm font-semibold tabular-nums">
                          {formatCurrencyBRL(item.price, item.purpose)}
                        </span>
                        <span className="text-xs font-semibold text-white/95 underline-offset-4 group-hover:underline">
                          {isCenter ? 'Mais detalhes' : 'Focar'}
                        </span>
                      </div>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </MotionSection>
  );
}
