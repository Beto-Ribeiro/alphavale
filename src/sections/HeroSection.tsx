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

const HERO_PHOTO_URL = 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c';
const HERO_PHOTO_ALT =
  'Residência contemporânea com fachada iluminada e jardim frontal em apresentação conceitual para Taubaté';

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
      aria-labelledby="hero-heading-desktop hero-heading-mobile"
      className="relative pt-[calc(var(--mobile-header-height)+0.75rem)] pb-10 min-[840px]:pt-24 min-[840px]:pb-14"
    >
      <div className="container-editorial">
        {/* HERO MOBILE EDITORIAL (< 840px) — Foto arquitetônica imediata + busca sobreposta (sem HeroReveal pesado) */}
        <div className="min-[840px]:hidden">
          <div className="relative aspect-[16/11] w-full overflow-hidden rounded-[22px] border border-[var(--border-subtle)] bg-[var(--bg-surface-subtle)] shadow-[var(--shadow-sm)]">
            <ResponsiveImage
              baseUrl={HERO_PHOTO_URL}
              alt={HERO_PHOTO_ALT}
              priority
              sizes="100vw"
              className="h-full w-full"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-black/82 via-black/32 to-black/10"
            />
            <div className="absolute inset-x-0 bottom-0 px-4 pt-6 pb-9 text-white">
              <h1
                id="hero-heading-mobile"
                className="font-display text-[clamp(1.75rem,7vw,2.35rem)] font-medium leading-[1.06] tracking-[-0.02em] text-white"
              >
                {HERO_COPY.headline}
              </h1>
              <p className="mt-1.5 max-w-[38ch] text-[13px] leading-snug text-white/90">
                {HERO_COPY.subtitle}
              </p>
            </div>
          </div>

          {/* Barra de busca elevada sobrepondo a borda da foto */}
          <div className="relative z-10 -mt-5 px-1">
            <PropertySearch
              filters={filters}
              totalResults={totalResults}
              onChange={onChangeFilters}
              onOpenFilters={onOpenFilters}
              onSubmitSearch={onSearchSubmit}
              onClearAll={onClearFilters}
            />
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-2.5 px-1">
            <LiquidArrowButton
              onClick={onExploreCatalog}
              ariaLabel="Explorar catálogo de imóveis"
            >
              {HERO_COPY.primaryCta}
            </LiquidArrowButton>

            <button
              type="button"
              onClick={onGoToContact}
              className="inline-flex min-h-[48px] items-center rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-surface-subtle)]"
            >
              {HERO_COPY.secondaryCta}
            </button>
          </div>
        </div>

        {/* HERO DESKTOP (>= 840px) — Composição editorial + Quadro planta-para-foto */}
        <div className="hidden min-[840px]:grid grid-cols-[1.06fr_0.94fr] items-center gap-12">
          <div className="flex flex-col items-start">
            <div className="overflow-hidden">
              <motion.h1
                id="hero-heading-desktop"
                initial={prefersReduced ? false : { y: 24, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="font-display text-[clamp(2.5rem,4.8vw,3.9rem)] font-medium leading-[1.06] tracking-[-0.025em] text-[var(--text-primary)]"
              >
                {HERO_COPY.headline}
              </motion.h1>
            </div>

            <p className="mt-3.5 max-w-[46ch] text-base leading-relaxed text-[var(--text-secondary)]">
              {HERO_COPY.subtitle}
            </p>

            <div className="mt-6 w-full">
              <PropertySearch
                filters={filters}
                totalResults={totalResults}
                onChange={onChangeFilters}
                onOpenFilters={onOpenFilters}
                onSubmitSearch={onSearchSubmit}
                onClearAll={onClearFilters}
              />
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <LiquidArrowButton
                onClick={onExploreCatalog}
                ariaLabel="Explorar catálogo de imóveis"
              >
                {HERO_COPY.primaryCta}
              </LiquidArrowButton>

              <button
                type="button"
                onClick={onGoToContact}
                className="inline-flex min-h-[48px] items-center rounded-full border border-[var(--border-strong)] bg-transparent px-5 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-surface)]"
              >
                {HERO_COPY.secondaryCta}
              </button>
            </div>
          </div>

          <div>
            <HeroReveal imageUrl={HERO_PHOTO_URL} imageAlt={HERO_PHOTO_ALT} />
          </div>
        </div>

        {/* Faixa horizontal inferior de amostras do catálogo */}
        <div className="mt-8 border-t border-[var(--border-subtle)] pt-5">
          <div className="mb-3 flex items-center justify-between gap-2">
            <p className="text-xs font-semibold tracking-[0.06em] text-[var(--text-muted)] uppercase">
              Amostras do catálogo em Taubaté
            </p>
            <button
              type="button"
              onClick={onExploreCatalog}
              className="min-h-[36px] text-xs font-semibold text-[var(--accent-warm)] hover:underline"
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
                  <p className="mt-0.5 text-xs font-semibold text-[var(--accent-warm)] tabular-nums">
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
