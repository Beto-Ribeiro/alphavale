import { motion, useReducedMotion } from 'motion/react';
import { HERO_COPY } from '../data/brand';
import type { Property, PropertyFilters } from '../types/property';
import { formatCurrencyBRL } from '../lib/formatters';
import { HeroReveal } from '../components/motion/HeroReveal';
import { LiquidArrowButton } from '../components/motion/LiquidArrowButton';
import { PropertySearch } from '../components/search/PropertySearch';
import { ResponsiveImage } from '../components/ui/ResponsiveImage';

interface HeroSectionProps {
  filters: PropertyFilters;
  totalResults: number;
  featuredStrip: Property[];
  onChangeFilters: (patch: Partial<PropertyFilters>) => void;
  onOpenFilters: () => void;
  onSearchSubmit: () => void;
  onClearFilters: () => void;
  onExploreCatalog: () => void;
  onGoToContact: () => void;
  onSelectProperty: (property: Property) => void;
}

export function HeroSection({
  filters,
  totalResults,
  featuredStrip,
  onChangeFilters,
  onOpenFilters,
  onSearchSubmit,
  onClearFilters,
  onExploreCatalog,
  onGoToContact,
  onSelectProperty,
}: HeroSectionProps) {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="inicio"
      aria-labelledby="hero-heading"
      className="relative pt-[calc(var(--mobile-header-height)+1.25rem)] pb-10 min-[840px]:pt-24 min-[840px]:pb-14"
    >
      <div className="container-editorial">
        <div className="grid grid-cols-1 items-center gap-7 lg:grid-cols-[1.06fr_0.94fr] lg:gap-12">
          {/* Coluna Editorial + Busca */}
          <div className="flex flex-col items-start">
            <span className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1 text-[11px] font-semibold tracking-[0.04em] text-[var(--text-secondary)]">
              <span
                className="h-1.5 w-1.5 rounded-full bg-[var(--accent-primary)]"
                aria-hidden="true"
              />
              <span>{HERO_COPY.eyebrow}</span>
            </span>

            <div className="mt-4 overflow-hidden">
              <motion.h1
                id="hero-heading"
                initial={prefersReduced ? false : { y: 24, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="font-display text-[clamp(2.15rem,6.5vw,3.9rem)] font-medium leading-[1.06] tracking-[-0.025em] text-[var(--text-primary)]"
              >
                {HERO_COPY.headline}
              </motion.h1>
            </div>

            <p className="mt-3 max-w-[46ch] text-[15px] leading-relaxed text-[var(--text-secondary)] sm:text-base">
              {HERO_COPY.subtitle}
            </p>

            {/* Barra de pesquisa principal */}
            <div className="mt-5 w-full">
              <PropertySearch
                filters={filters}
                totalResults={totalResults}
                onChange={onChangeFilters}
                onOpenFilters={onOpenFilters}
                onSubmitSearch={onSearchSubmit}
                onClearAll={onClearFilters}
              />
            </div>

            {/* CTAs */}
            <div className="mt-5 flex flex-wrap items-center gap-2.5 sm:gap-3">
              <LiquidArrowButton
                onClick={onExploreCatalog}
                ariaLabel="Explorar catálogo de imóveis"
              >
                {HERO_COPY.primaryCta}
              </LiquidArrowButton>

              <button
                type="button"
                onClick={onGoToContact}
                className="inline-flex min-h-[48px] items-center rounded-full border border-[var(--border-strong)] bg-transparent px-4 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-surface)] sm:px-5"
              >
                {HERO_COPY.secondaryCta}
              </button>
            </div>
          </div>

          {/* Quadro Liquid Cursor Reveal: Planta -> Foto real */}
          <div>
            <HeroReveal
              imageUrl="https://images.unsplash.com/photo-1600585154340-be6161a56a0c"
              imageAlt="Residência contemporânea com fachada iluminada e jardim frontal em apresentação conceitual para Taubaté"
            />
          </div>
        </div>

        {/* Faixa horizontal inferior inspirada no Vídeo 1 (Hero Section 3) */}
        <div className="mt-8 border-t border-[var(--border-subtle)] pt-5">
          <div className="mb-3 flex items-center justify-between gap-2">
            <p className="text-xs font-semibold tracking-[0.06em] text-[var(--text-muted)] uppercase">
              Amostras do catálogo em Taubaté
            </p>
            <button
              type="button"
              onClick={onExploreCatalog}
              className="min-h-[36px] text-xs font-semibold text-[var(--accent-primary)] hover:underline"
            >
              Ver todos
            </button>
          </div>

          <div className="no-scrollbar flex gap-3 overflow-x-auto pb-1">
            {featuredStrip.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectProperty(item)}
                className="group flex min-w-[215px] shrink-0 items-center gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-2 text-left transition-all duration-200 hover:border-[var(--border-strong)] hover:shadow-[var(--shadow-sm)] sm:min-w-[235px]"
              >
                <div className="h-14 w-16 shrink-0 overflow-hidden rounded-xl bg-[var(--bg-surface-subtle)]">
                  <ResponsiveImage
                    baseUrl={item.images[0].url}
                    alt={item.images[0].alt}
                    sizes="96px"
                    className="h-full w-full transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-xs font-semibold text-[var(--text-primary)]">
                    {item.shortTitle}
                  </p>
                  <p className="truncate text-[11px] text-[var(--text-muted)]">
                    {item.neighborhood}
                  </p>
                  <p className="mt-0.5 text-xs font-semibold text-[var(--accent-primary)] tabular-nums">
                    {formatCurrencyBRL(item.price, item.purpose)}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
