import { useRef } from 'react';
import { RotateCcw, Search, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import type {
  PriceRangeKey,
  PropertyFilters,
  PropertyPurpose,
  PropertySort,
  PropertyType,
} from '../../types/property';
import { useBodyScrollLock, useFocusTrap } from '../../hooks/useModalAccessibility';

interface FilterSheetProps {
  open: boolean;
  filters: PropertyFilters;
  neighborhoods: string[];
  resultCount: number;
  onChange: (patch: Partial<PropertyFilters>) => void;
  onClearAll: () => void;
  onClose: () => void;
  onApplyAndScroll: () => void;
}

const PURPOSES: Array<{ value: 'todos' | PropertyPurpose; label: string }> = [
  { value: 'todos', label: 'Comprar ou alugar' },
  { value: 'comprar', label: 'Comprar' },
  { value: 'alugar', label: 'Alugar' },
];

const TYPES: Array<{ value: 'todos' | PropertyType; label: string }> = [
  { value: 'todos', label: 'Todos' },
  { value: 'apartamento', label: 'Apartamento' },
  { value: 'casa', label: 'Casa' },
  { value: 'condominio', label: 'Condomínio' },
  { value: 'terreno', label: 'Terreno' },
  { value: 'lancamento', label: 'Lançamento' },
];

const BEDROOM_STEPS = [
  { value: 0, label: 'Qualquer' },
  { value: 1, label: '1+' },
  { value: 2, label: '2+' },
  { value: 3, label: '3+' },
  { value: 4, label: '4+' },
];

const PRICE_RANGES: Array<{ value: PriceRangeKey; label: string }> = [
  { value: 'todos', label: 'Qualquer faixa' },
  { value: 'ate-500k', label: 'Compra até R$ 500 mil' },
  { value: '500k-900k', label: 'Compra R$ 500 mil a R$ 900 mil' },
  { value: 'acima-900k', label: 'Compra acima de R$ 900 mil' },
  { value: 'aluguel-ate-3k', label: 'Locação até R$ 3.500/mês' },
];

const SORT_OPTIONS: Array<{ value: PropertySort; label: string }> = [
  { value: 'relevancia', label: 'Seleção inicial' },
  { value: 'menor-preco', label: 'Menor valor' },
  { value: 'maior-preco', label: 'Maior valor' },
  { value: 'maior-area', label: 'Maior metragem' },
];

export function FilterSheet({
  open,
  filters,
  neighborhoods,
  resultCount,
  onChange,
  onClearAll,
  onClose,
  onApplyAndScroll,
}: FilterSheetProps) {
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
          aria-labelledby="filter-sheet-title"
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
            initial={
              prefersReduced
                ? { opacity: 1 }
                : { opacity: 0, y: 40 }
            }
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 36 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex max-h-[88dvh] w-full max-w-[560px] flex-col overflow-hidden rounded-t-[28px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] shadow-[var(--shadow-md)] sm:rounded-[24px]"
          >
            {/* Alça visual mobile */}
            <div className="flex justify-center pt-3 sm:hidden" aria-hidden="true">
              <span className="h-1 w-10 rounded-full bg-[var(--border-strong)]" />
            </div>

            {/* Cabeçalho do sheet */}
            <div className="flex items-center justify-between border-b border-[var(--border-subtle)] px-5 py-3.5">
              <div>
                <h2
                  id="filter-sheet-title"
                  className="font-display text-xl font-semibold text-[var(--text-primary)]"
                >
                  Buscar e filtrar imóveis
                </h2>
                <p className="text-xs text-[var(--text-muted)]">
                  Catálogo demonstrativo de Taubaté, SP
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Fechar filtros"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--text-primary)] hover:bg-[var(--bg-surface-subtle)]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            {/* Corpo rolável */}
            <div className="flex-1 space-y-5 overflow-y-auto px-5 py-4">
              {/* Campo de texto */}
              <div>
                <label
                  htmlFor="sheet-search-input"
                  className="mb-1.5 block text-xs font-semibold tracking-wide text-[var(--text-secondary)] uppercase"
                >
                  Palavra-chave, bairro ou empreendimento
                </label>
                <div className="relative">
                  <Search
                    className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]"
                    aria-hidden="true"
                  />
                  <input
                    id="sheet-search-input"
                    type="search"
                    value={filters.query}
                    onChange={(e) => onChange({ query: e.target.value })}
                    placeholder="Ex.: Jardim das Nações, varanda, térrea..."
                    className="h-12 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] pr-10 pl-10 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-primary)] focus:outline-none"
                  />
                </div>
              </div>

              {/* Finalidade */}
              <div>
                <span className="mb-2 block text-xs font-semibold tracking-wide text-[var(--text-secondary)] uppercase">
                  Finalidade
                </span>
                <div className="grid grid-cols-3 gap-2">
                  {PURPOSES.map((item) => {
                    const active = filters.purpose === item.value;
                    return (
                      <button
                        key={item.value}
                        type="button"
                        aria-pressed={active}
                        onClick={() => onChange({ purpose: item.value })}
                        className={`min-h-[44px] rounded-xl border px-2 text-xs font-semibold transition-colors ${
                          active
                            ? 'border-[var(--accent-primary)] bg-[var(--accent-primary)] text-[var(--accent-on-primary)]'
                            : 'border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--text-secondary)] hover:border-[var(--border-strong)]'
                        }`}
                      >
                        {item.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Tipo de imóvel */}
              <div>
                <span className="mb-2 block text-xs font-semibold tracking-wide text-[var(--text-secondary)] uppercase">
                  Tipo de imóvel
                </span>
                <div className="flex flex-wrap gap-2">
                  {TYPES.map((item) => {
                    const active = filters.type === item.value;
                    return (
                      <button
                        key={item.value}
                        type="button"
                        aria-pressed={active}
                        onClick={() => onChange({ type: item.value })}
                        className={`min-h-[42px] rounded-full border px-3.5 text-xs font-semibold transition-colors ${
                          active
                            ? 'border-[var(--accent-primary)] bg-[var(--accent-primary)] text-[var(--accent-on-primary)]'
                            : 'border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--text-secondary)] hover:border-[var(--border-strong)]'
                        }`}
                      >
                        {item.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Bairro */}
              <div>
                <label
                  htmlFor="sheet-neighborhood-select"
                  className="mb-1.5 block text-xs font-semibold tracking-wide text-[var(--text-secondary)] uppercase"
                >
                  Bairro em Taubaté (exemplos)
                </label>
                <select
                  id="sheet-neighborhood-select"
                  value={filters.neighborhood}
                  onChange={(e) => onChange({ neighborhood: e.target.value })}
                  className="h-12 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3.5 text-sm text-[var(--text-primary)] focus:border-[var(--accent-primary)] focus:outline-none"
                >
                  <option value="todos">Todos os bairros</option>
                  {neighborhoods.map((nb) => (
                    <option key={nb} value={nb}>
                      {nb}
                    </option>
                  ))}
                </select>
              </div>

              {/* Quartos */}
              <div>
                <span className="mb-2 block text-xs font-semibold tracking-wide text-[var(--text-secondary)] uppercase">
                  Quartos
                </span>
                <div className="grid grid-cols-5 gap-1.5">
                  {BEDROOM_STEPS.map((step) => {
                    const active = filters.minBedrooms === step.value;
                    return (
                      <button
                        key={step.value}
                        type="button"
                        aria-pressed={active}
                        onClick={() => onChange({ minBedrooms: step.value })}
                        className={`min-h-[44px] rounded-xl border text-xs font-semibold transition-colors ${
                          active
                            ? 'border-[var(--accent-primary)] bg-[var(--accent-primary)] text-[var(--accent-on-primary)]'
                            : 'border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--text-secondary)] hover:border-[var(--border-strong)]'
                        }`}
                      >
                        {step.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Faixa de preço + ordenação */}
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="sheet-price-select"
                    className="mb-1.5 block text-xs font-semibold tracking-wide text-[var(--text-secondary)] uppercase"
                  >
                    Faixa de valor
                  </label>
                  <select
                    id="sheet-price-select"
                    value={filters.priceRange}
                    onChange={(e) =>
                      onChange({ priceRange: e.target.value as PriceRangeKey })
                    }
                    className="h-12 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 text-sm text-[var(--text-primary)] focus:border-[var(--accent-primary)] focus:outline-none"
                  >
                    {PRICE_RANGES.map((range) => (
                      <option key={range.value} value={range.value}>
                        {range.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="sheet-sort-select"
                    className="mb-1.5 block text-xs font-semibold tracking-wide text-[var(--text-secondary)] uppercase"
                  >
                    Ordenar por
                  </label>
                  <select
                    id="sheet-sort-select"
                    value={filters.sort}
                    onChange={(e) => onChange({ sort: e.target.value as PropertySort })}
                    className="h-12 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 text-sm text-[var(--text-primary)] focus:border-[var(--accent-primary)] focus:outline-none"
                  >
                    {SORT_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* Rodapé fixo respeitando safe area */}
            <div
              className="flex items-center justify-between gap-3 border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] px-5 py-3.5"
              style={{
                paddingBottom: 'calc(0.875rem + env(safe-area-inset-bottom, 0px))',
              }}
            >
              <button
                type="button"
                onClick={onClearAll}
                className="inline-flex min-h-[46px] items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] px-4 text-sm font-semibold text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                <span>Limpar</span>
              </button>

              <button
                type="button"
                onClick={onApplyAndScroll}
                className="inline-flex min-h-[46px] flex-1 items-center justify-center rounded-xl bg-[var(--accent-primary)] px-5 text-sm font-semibold text-[var(--accent-on-primary)] transition-colors hover:bg-[var(--accent-primary-hover)] tabular-nums"
              >
                Mostrar {resultCount} {resultCount === 1 ? 'imóvel' : 'imóveis'}
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
