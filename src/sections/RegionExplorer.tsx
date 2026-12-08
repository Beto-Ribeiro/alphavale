import { useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'motion/react';
import type { PropertyFilters, RegionHighlight } from '../types/property';
import { ResponsiveImage } from '../components/ui/ResponsiveImage';

interface RegionExplorerProps {
  regions: RegionHighlight[];
  onSelectRegion: (patch: Partial<PropertyFilters>) => void;
}

const DESKTOP_SLOTS = [
  { top: '4%', left: '4%' },
  { top: '3%', left: '50%', baseTransform: '-translate-x-1/2' },
  { top: '4%', right: '4%' },
  { bottom: '4%', left: '4%' },
  { bottom: '3%', left: '50%', baseTransform: '-translate-x-1/2' },
  { bottom: '4%', right: '4%' },
];

function FlyingRegionCard({
  region,
  index,
  scrollYProgress,
  slot,
  onSelect,
}: {
  region: RegionHighlight;
  index: number;
  scrollYProgress: MotionValue<number>;
  slot: (typeof DESKTOP_SLOTS)[number];
  onSelect: (patch: Partial<PropertyFilters>) => void;
}) {
  const start = Math.min(0.24, index * 0.04);
  const end = Math.min(0.76, start + 0.34);

  const scale = useTransform(scrollYProgress, [start, end], [0.9, 1]);
  const opacity = useTransform(scrollYProgress, [start, start + 0.14], [0.75, 1]);
  const y = useTransform(scrollYProgress, [start, end], [16, -10]);

  const { baseTransform = '', ...positionStyle } = slot;

  return (
    <motion.button
      type="button"
      onClick={() => onSelect(region.filterPatch)}
      style={{ ...positionStyle, scale, opacity, y }}
      className={`group absolute z-10 w-[180px] xl:w-[215px] overflow-hidden rounded-[18px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-left shadow-[var(--shadow-md)] transition-colors hover:border-[var(--border-strong)] ${baseTransform}`}
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[var(--bg-surface-subtle)]">
        <ResponsiveImage
          baseUrl={region.imageUrl}
          alt={region.imageAlt}
          sizes="220px"
          className="h-full w-full transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <div className="p-2.5 xl:p-3">
        <span className="text-[9.5px] font-semibold tracking-wider text-[var(--text-muted)] uppercase">
          {region.categoryLabel}
        </span>
        <div className="mt-0.5 flex items-center justify-between gap-1.5">
          <h3 className="font-display text-sm xl:text-[15px] font-medium text-[var(--text-primary)] truncate">
            {region.name}
          </h3>
          <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[var(--accent-primary)]" aria-hidden="true" />
        </div>
        <p className="mt-0.5 text-[11px] text-[var(--text-secondary)] line-clamp-1">
          {region.subtitle}
        </p>
      </div>
    </motion.button>
  );
}

/**
 * Seção de bairros e jeitos de morar em Taubaté:
 * no desktop (>= 840px, sem redução de movimento) adapta "Flying Media Scroll"
 * de forma curta e contida; no mobile e em reduced motion entrega grade visual direta.
 */
export function RegionExplorer({ regions, onSelectRegion }: RegionExplorerProps) {
  const containerRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  return (
    <section
      id="regioes"
      ref={containerRef}
      aria-labelledby="regions-heading"
      className="relative py-12 min-[840px]:py-16"
    >
      {/* Mobile / Tablet / Reduced Motion: Grade direta de 2 colunas */}
      <div className={`container-editorial ${prefersReduced ? '' : 'min-[840px]:hidden'}`}>
        <div className="mb-6">
          <p className="text-xs font-semibold tracking-[0.06em] text-[var(--text-muted)] uppercase">
            Curadoria demonstrativa · Taubaté
          </p>
          <h2
            id="regions-heading"
            className="mt-1 font-display text-[clamp(1.65rem,4vw,2.4rem)] font-medium text-[var(--text-primary)]"
          >
            Bairros e jeitos de morar
          </h2>
          <p className="mt-1.5 max-w-[46ch] text-sm text-[var(--text-secondary)]">
            Toque em uma região ou perfil para filtrar o catálogo automaticamente.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-4">
          {regions.map((region) => (
            <button
              key={region.id}
              type="button"
              onClick={() => onSelectRegion(region.filterPatch)}
              className="group flex flex-col overflow-hidden rounded-[18px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-left shadow-[var(--shadow-xs)] transition-all hover:border-[var(--border-strong)] hover:shadow-[var(--shadow-sm)]"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[var(--bg-surface-subtle)]">
                <ResponsiveImage
                  baseUrl={region.imageUrl}
                  alt={region.imageAlt}
                  sizes="(max-width: 640px) 48vw, 32vw"
                  className="h-full w-full transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div className="p-2.5 sm:p-3.5">
                <span className="block text-[10px] font-medium text-[var(--text-muted)]">
                  {region.categoryLabel}
                </span>
                <div className="mt-0.5 flex items-center justify-between gap-1">
                  <h3 className="font-display text-sm font-medium text-[var(--text-primary)] sm:text-base">
                    {region.name}
                  </h3>
                  <ArrowUpRight
                    className="h-3.5 w-3.5 shrink-0 text-[var(--accent-primary)]"
                    aria-hidden="true"
                  />
                </div>
                <p className="mt-0.5 line-clamp-2 text-[11px] text-[var(--text-secondary)] sm:text-xs">
                  {region.subtitle}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Desktop com Flying Media Scroll (>= 840px) */}
      {!prefersReduced && (
        <div className="hidden min-[840px]:block">
          <div className="relative mx-auto h-[150vh] max-w-[var(--container-max)] px-[var(--container-pad-x)]">
            <div className="sticky top-20 flex h-[82vh] min-h-[680px] items-center justify-center overflow-hidden rounded-[var(--radius-xl)] border border-[var(--border-subtle)] bg-[var(--bg-surface-subtle)]/55">
              <div className="relative z-20 max-w-[360px] rounded-[var(--radius-lg)] border border-[var(--border-subtle)] bg-[var(--bg-surface-nav)] px-6 py-5 text-center shadow-[var(--shadow-sm)] backdrop-blur-md">
                <p className="text-[11px] font-semibold tracking-[0.08em] text-[var(--text-muted)] uppercase">
                  Curadoria demonstrativa · Taubaté
                </p>
                <h2 className="mt-1.5 font-display text-3xl font-medium leading-tight text-[var(--text-primary)]">
                  Bairros e jeitos de morar
                </h2>
                <p className="mt-2 text-sm text-[var(--text-secondary)]">
                  Selecione um cartão para aplicar o filtro no catálogo.
                </p>
              </div>

              {regions.slice(0, DESKTOP_SLOTS.length).map((region, idx) => (
                <FlyingRegionCard
                  key={region.id}
                  region={region}
                  index={idx}
                  scrollYProgress={scrollYProgress}
                  slot={DESKTOP_SLOTS[idx]}
                  onSelect={onSelectRegion}
                />
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
