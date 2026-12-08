import { Heart } from 'lucide-react';
import type { Property } from '../../types/property';
import {
  formatCurrencyBRL,
  formatPurposeLabel,
  formatSpecsSummary,
  formatTypeLabel,
} from '../../lib/formatters';
import { ResponsiveImage } from '../ui/ResponsiveImage';

interface PropertyCardProps {
  property: Property;
  isFavorite: boolean;
  onToggleFavorite: (propertyId: string) => void;
  onSelect: (property: Property) => void;
}

export function PropertyCard({
  property,
  isFavorite,
  onToggleFavorite,
  onSelect,
}: PropertyCardProps) {
  const specs = formatSpecsSummary(
    property.bedrooms,
    property.bathrooms,
    property.parking,
    property.areaSqm,
  );

  return (
    <article className="group relative flex flex-col overflow-hidden rounded-[16px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] shadow-[var(--shadow-xs)] transition-all duration-200 hover:border-[var(--border-strong)] hover:shadow-[var(--shadow-sm)]">
      {/* Botão de favoritar independente (sem aninhamento de botões) */}
      <button
        type="button"
        onClick={() => onToggleFavorite(property.id)}
        aria-label={
          isFavorite
            ? `Remover ${property.shortTitle} dos salvos`
            : `Salvar ${property.shortTitle} nos favoritos`
        }
        aria-pressed={isFavorite}
        className="absolute top-1 right-1 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full focus-visible:outline-2"
      >
        <span
          className={`flex h-8 w-8 items-center justify-center rounded-full border transition-colors ${
            isFavorite
              ? 'border-[var(--accent-primary)] bg-[var(--accent-primary)] text-[var(--accent-on-primary)]'
              : 'border-white/30 bg-black/40 text-white backdrop-blur-xs hover:bg-black/60'
          }`}
        >
          <Heart
            className={`h-4 w-4 ${isFavorite ? 'fill-current' : ''}`}
            aria-hidden="true"
          />
        </span>
      </button>

      {/* Área principal clicável do card */}
      <button
        type="button"
        onClick={() => onSelect(property)}
        className="flex flex-1 flex-col text-left focus-visible:outline-2"
      >
        <div className="relative aspect-[4/3] w-full overflow-hidden bg-[var(--bg-surface-subtle)]">
          <ResponsiveImage
            baseUrl={property.images[0].url}
            alt={property.images[0].alt}
            sizes="(max-width: 640px) 48vw, (max-width: 1024px) 32vw, 24vw"
            className="h-full w-full transition-transform duration-300 group-hover:scale-[1.03]"
          />
          <span className="absolute bottom-2 left-2 rounded-full bg-black/60 px-2 py-0.5 text-[10px] font-semibold tracking-wide text-white backdrop-blur-xs sm:text-[11px]">
            {formatPurposeLabel(property.purpose)}
          </span>
        </div>

        <div className="flex flex-1 flex-col p-2.5 sm:p-3.5">
          <div className="flex items-center justify-between gap-1 text-[10.5px] font-medium text-[var(--text-muted)] sm:text-[11px]">
            <span className="truncate">{formatTypeLabel(property.type)}</span>
            <span className="shrink-0">Exemplo</span>
          </div>

          <h3 className="mt-1 line-clamp-2 font-display text-[13.5px] font-medium leading-[1.25] text-[var(--text-primary)] sm:text-[16px]">
            {property.shortTitle}
          </h3>

          <p className="mt-0.5 truncate text-[11px] text-[var(--text-secondary)] sm:text-xs">
            {property.neighborhood} · {property.city}
          </p>

          <div className="mt-auto pt-2.5">
            <p className="text-[14px] font-bold leading-tight text-[var(--accent-primary)] tabular-nums sm:text-[16px]">
              {formatCurrencyBRL(property.price, property.purpose)}
            </p>
            <p className="mt-1 text-[10.5px] leading-tight text-[var(--text-muted)] tabular-nums sm:text-xs">
              {specs}
            </p>
          </div>
        </div>
      </button>
    </article>
  );
}
