import { Search, SlidersHorizontal, X } from 'lucide-react';
import type { PropertyFilters, PropertyPurpose, PropertyType } from '../../types/property';
import { countActiveFilters } from '../../lib/propertyService';

interface PropertySearchProps {
  filters: PropertyFilters;
  totalResults: number;
  onChange: (patch: Partial<PropertyFilters>) => void;
  onOpenFilters: () => void;
  onSubmitSearch: () => void;
  onClearAll: () => void;
}

const PURPOSE_OPTIONS: Array<{ value: 'todos' | PropertyPurpose; label: string }> = [
  { value: 'todos', label: 'Todos' },
  { value: 'comprar', label: 'Comprar' },
  { value: 'alugar', label: 'Alugar' },
];

const TYPE_CHIPS: Array<{ value: 'todos' | PropertyType; label: string }> = [
  { value: 'todos', label: 'Todos os tipos' },
  { value: 'apartamento', label: 'Apartamentos' },
  { value: 'casa', label: 'Casas' },
  { value: 'condominio', label: 'Condomínio' },
  { value: 'terreno', label: 'Terrenos' },
  { value: 'lancamento', label: 'Lançamentos' },
];

export function PropertySearch({
  filters,
  totalResults,
  onChange,
  onOpenFilters,
  onSubmitSearch,
  onClearAll,
}: PropertySearchProps) {
  const activeCount = countActiveFilters(filters);

  return (
    <div
      id="buscar"
      className="w-full rounded-[var(--radius-lg)] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3 shadow-[var(--shadow-sm)] sm:p-4"
    >
      {/* Linha superior: finalidade + contagem */}
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div
          role="group"
          aria-label="Finalidade do imóvel"
          className="inline-flex rounded-full bg-[var(--bg-surface-subtle)] p-1"
        >
          {PURPOSE_OPTIONS.map((option) => {
            const active = filters.purpose === option.value;
            return (
              <button
                key={option.value}
                type="button"
                aria-pressed={active}
                onClick={() => onChange({ purpose: option.value })}
                className={`min-h-[38px] rounded-full px-3.5 text-xs font-semibold transition-colors sm:text-[13px] ${
                  active
                    ? 'bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-[var(--shadow-xs)]'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {option.label}
              </button>
            );
          })}
        </div>

        <span className="text-xs font-medium text-[var(--text-muted)] tabular-nums">
          {totalResults} {totalResults === 1 ? 'imóvel exemplo' : 'imóveis exemplo'}
        </span>
      </div>

      {/* Campo principal de busca + botões */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          onSubmitSearch();
        }}
        role="search"
        aria-label="Buscar imóveis em Taubaté"
        className="flex flex-col gap-2 sm:flex-row sm:items-center"
      >
        <div className="relative flex flex-1 items-center">
          <Search
            className="pointer-events-none absolute left-3.5 h-[18px] w-[18px] text-[var(--text-muted)]"
            aria-hidden="true"
          />
          <label htmlFor="hero-property-search" className="sr-only">
            Buscar por bairro, cidade, tipo ou nome do empreendimento
          </label>
          <input
            id="hero-property-search"
            type="search"
            value={filters.query}
            onChange={(e) => onChange({ query: e.target.value })}
            placeholder="Bairro, tipo ou empreendimento em Taubaté..."
            className="h-12 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] pr-10 pl-10 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-primary)] focus:outline-none"
          />
          {filters.query && (
            <button
              type="button"
              onClick={() => onChange({ query: '' })}
              aria-label="Limpar texto da busca"
              className="absolute right-1.5 inline-flex h-10 w-10 items-center justify-center rounded-lg text-[var(--text-muted)] hover:bg-[var(--bg-surface-subtle)] hover:text-[var(--text-primary)]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenFilters}
            aria-label={`Abrir filtros avançados (${activeCount} ativos)`}
            className="inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-subtle)] px-4 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)] sm:flex-initial"
          >
            <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
            <span>Filtros</span>
            {activeCount > 0 && (
              <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[var(--accent-primary)] px-1.5 text-[11px] font-bold text-[var(--accent-on-primary)] tabular-nums">
                {activeCount}
              </span>
            )}
          </button>

          <button
            type="submit"
            className="inline-flex h-12 flex-1 items-center justify-center rounded-xl bg-[var(--accent-primary)] px-5 text-sm font-semibold text-[var(--accent-on-primary)] transition-colors hover:bg-[var(--accent-primary-hover)] sm:flex-initial"
          >
            Buscar
          </button>
        </div>
      </form>

      {/* Chips roláveis por tipo de imóvel */}
      <div className="mt-3 flex items-center gap-2">
        <div
          className="no-scrollbar flex flex-1 items-center gap-1.5 overflow-x-auto pb-0.5"
          role="group"
          aria-label="Filtrar por tipo de imóvel"
        >
          {TYPE_CHIPS.map((chip) => {
            const active = filters.type === chip.value;
            return (
              <button
                key={chip.value}
                type="button"
                aria-pressed={active}
                onClick={() => onChange({ type: chip.value })}
                className={`min-h-[36px] shrink-0 rounded-full border px-3 text-xs font-medium transition-colors ${
                  active
                    ? 'border-[var(--accent-primary)] bg-[var(--accent-primary)] text-[var(--accent-on-primary)]'
                    : 'border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]'
                }`}
              >
                {chip.label}
              </button>
            );
          })}
        </div>

        {activeCount > 0 && (
          <button
            type="button"
            onClick={onClearAll}
            className="min-h-[36px] shrink-0 rounded-full px-2.5 text-xs font-semibold text-[var(--accent-warm)] hover:underline"
          >
            Limpar
          </button>
        )}
      </div>
    </div>
  );
}
