import { RotateCcw, SlidersHorizontal, X } from 'lucide-react';
import type { Property, PropertyFilters, PropertySort } from '../../types/property';
import { countActiveFilters } from '../../lib/propertyService';
import { formatPurposeLabel, formatTypeLabel } from '../../lib/formatters';
import { MotionSection } from '../motion/MotionSection';
import { PropertyCard } from './PropertyCard';

interface PropertyGridProps {
  properties: Property[];
  filters: PropertyFilters;
  isFavorite: (id: string) => boolean;
  onToggleFavorite: (id: string) => void;
  onSelectProperty: (property: Property) => void;
  onChangeFilters: (patch: Partial<PropertyFilters>) => void;
  onClearFilters: () => void;
  onOpenFilters: () => void;
}

export function PropertyGrid({
  properties,
  filters,
  isFavorite,
  onToggleFavorite,
  onSelectProperty,
  onChangeFilters,
  onClearFilters,
  onOpenFilters,
}: PropertyGridProps) {
  const activeCount = countActiveFilters(filters);

  const activeChips: Array<{ key: string; label: string; clear: () => void }> = [];
  if (filters.query.trim()) {
    activeChips.push({
      key: 'query',
      label: `"${filters.query.trim()}"`,
      clear: () => onChangeFilters({ query: '' }),
    });
  }
  if (filters.purpose !== 'todos') {
    activeChips.push({
      key: 'purpose',
      label: formatPurposeLabel(filters.purpose),
      clear: () => onChangeFilters({ purpose: 'todos' }),
    });
  }
  if (filters.type !== 'todos') {
    activeChips.push({
      key: 'type',
      label: formatTypeLabel(filters.type),
      clear: () => onChangeFilters({ type: 'todos' }),
    });
  }
  if (filters.neighborhood !== 'todos') {
    activeChips.push({
      key: 'neighborhood',
      label: filters.neighborhood,
      clear: () => onChangeFilters({ neighborhood: 'todos' }),
    });
  }
  if (filters.minBedrooms > 0) {
    activeChips.push({
      key: 'bedrooms',
      label: `${filters.minBedrooms}+ quartos`,
      clear: () => onChangeFilters({ minBedrooms: 0 }),
    });
  }
  if (filters.lifestyleTag) {
    activeChips.push({
      key: 'lifestyle',
      label: filters.lifestyleTag,
      clear: () => onChangeFilters({ lifestyleTag: '' }),
    });
  }

  return (
    <MotionSection
      id="catalogo"
      ariaLabelledBy="catalog-heading"
      className="py-10 min-[840px]:py-14"
    >
      <div className="container-editorial">
        {/* Cabeçalho do catálogo */}
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold tracking-[0.06em] text-[var(--text-muted)] uppercase">
              Catálogo demonstrativo · Taubaté, SP
            </p>
            <h2
              id="catalog-heading"
              className="mt-1 font-display text-[clamp(1.65rem,4vw,2.4rem)] font-medium text-[var(--text-primary)]"
            >
              Imóveis disponíveis nesta demonstração
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <label htmlFor="catalog-sort" className="sr-only">
              Ordenar imóveis
            </label>
            <select
              id="catalog-sort"
              value={filters.sort}
              onChange={(e) =>
                onChangeFilters({ sort: e.target.value as PropertySort })
              }
              className="h-11 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 text-xs font-semibold text-[var(--text-primary)] focus:border-[var(--accent-primary)] focus:outline-none"
            >
              <option value="relevancia">Seleção inicial</option>
              <option value="menor-preco">Menor valor</option>
              <option value="maior-preco">Maior valor</option>
              <option value="maior-area">Maior área</option>
            </select>

            <button
              type="button"
              onClick={onOpenFilters}
              className="inline-flex h-11 items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--border-strong)]"
            >
              <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Filtros</span>
              {activeCount > 0 && (
                <span className="rounded-full bg-[var(--accent-primary)] px-1.5 py-0.5 text-[10px] font-bold text-[var(--accent-on-primary)] tabular-nums">
                  {activeCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Barra de aviso transparente + chips ativos */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-3">
          <p className="text-xs text-[var(--text-secondary)]">
            <span className="font-semibold text-[var(--text-primary)] tabular-nums">
              {properties.length}
            </span>{' '}
            {properties.length === 1 ? 'resultado exibido' : 'resultados exibidos'} · Valores e unidades fictícios apenas para apresentação.
          </p>

          {activeChips.length > 0 && (
            <div className="flex flex-wrap items-center gap-1.5">
              {activeChips.map((chip) => (
                <button
                  key={chip.key}
                  type="button"
                  onClick={chip.clear}
                  aria-label={`Remover filtro ${chip.label}`}
                  className="inline-flex min-h-[34px] items-center gap-1 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface-subtle)] px-2.5 text-xs font-medium text-[var(--text-primary)] hover:border-[var(--border-strong)]"
                >
                  <span>{chip.label}</span>
                  <X className="h-3 w-3" aria-hidden="true" />
                </button>
              ))}
              <button
                type="button"
                onClick={onClearFilters}
                className="min-h-[34px] px-2 text-xs font-semibold text-[var(--accent-warm)] hover:underline"
              >
                Limpar tudo
              </button>
            </div>
          )}
        </div>

        {/* Grade obrigatória de 2 colunas no mobile (inclusive 320px) */}
        {properties.length > 0 ? (
          <div className="mt-5 grid grid-cols-2 gap-2.5 min-[375px]:gap-3 md:grid-cols-3 md:gap-4 xl:grid-cols-4 xl:gap-5">
            {properties.map((property) => (
              <PropertyCard
                key={property.id}
                property={property}
                isFavorite={isFavorite(property.id)}
                onToggleFavorite={onToggleFavorite}
                onSelect={onSelectProperty}
              />
            ))}
          </div>
        ) : (
          <div className="mt-6 rounded-[var(--radius-lg)] border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-5 py-10 text-center">
            <h3 className="font-display text-xl font-medium text-[var(--text-primary)]">
              Nenhum imóvel combina com esses filtros agora
            </h3>
            <p className="mx-auto mt-2 max-w-[42ch] text-sm text-[var(--text-secondary)]">
              Tente limpar algum filtro ou buscar outro bairro de Taubaté para ver as opções de demonstração.
            </p>
            <button
              type="button"
              onClick={onClearFilters}
              className="mt-5 inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[var(--accent-primary)] px-5 text-sm font-semibold text-[var(--accent-on-primary)] transition-colors hover:bg-[var(--accent-primary-hover)]"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              <span>Limpar filtros</span>
            </button>
          </div>
        )}
      </div>
    </MotionSection>
  );
}
