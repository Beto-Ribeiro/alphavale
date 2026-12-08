import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { useReducedMotion } from 'motion/react';
import { ResponsiveImage } from '../ui/ResponsiveImage';

export interface AccordionHouseItem {
  id: string;
  title: string;
  neighborhood: string;
  specLabel: string;
  imageUrl: string;
  imageAlt: string;
  propertyId?: string;
}

interface ImageAccordionProps {
  items: AccordionHouseItem[];
  onOpenItem?: (item: AccordionHouseItem) => void;
}

/**
 * Acordeão de imagens inspirado no bloco "Image Accordion" do Bencho:
 * painéis fotográficos em faixa que se expandem suavemente ao passar o cursor,
 * focar pelo teclado ou tocar, enquanto os painéis vizinhos recuam em proporção.
 */
export function ImageAccordion({ items, onOpenItem }: ImageAccordionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const prefersReduced = useReducedMotion();

  if (items.length === 0) return null;

  return (
    <div
      className="flex flex-col gap-2.5 md:h-[430px] md:flex-row md:gap-3 lg:h-[470px]"
      role="region"
      aria-label="Galeria expansível de casas em Taubaté"
    >
      {items.map((item, idx) => {
        const isActive = idx === activeIndex;

        return (
          <div
            key={item.id}
            onMouseEnter={() => setActiveIndex(idx)}
            style={{
              flexGrow: isActive ? 4.2 : 1,
              flexBasis: '0%',
              transitionDuration: prefersReduced ? '0ms' : '480ms',
            }}
            className={`group relative overflow-hidden rounded-[20px] border border-[var(--border-subtle)] bg-[var(--bg-surface-subtle)] transition-[flex-grow,height,border-color] ease-[cubic-bezier(0.22,1,0.36,1)] ${
              isActive
                ? 'h-[248px] border-[var(--border-strong)] shadow-[var(--shadow-md)] md:h-full'
                : 'h-[72px] md:h-full'
            }`}
          >
            <button
              type="button"
              onClick={() => {
                if (!isActive) {
                  setActiveIndex(idx);
                } else if (onOpenItem) {
                  onOpenItem(item);
                }
              }}
              onFocus={() => setActiveIndex(idx)}
              aria-expanded={isActive}
              aria-label={`${item.title}, ${item.neighborhood}. ${isActive ? 'Abrir detalhes' : 'Expandir imagem'}`}
              className="relative block h-full w-full text-left focus-visible:outline-2 focus-visible:outline-offset-[-3px]"
            >
              <ResponsiveImage
                baseUrl={item.imageUrl}
                alt={item.imageAlt}
                sizes="(max-width: 768px) 100vw, 48vw"
                className={`h-full w-full transition-transform ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  prefersReduced ? '' : 'duration-500'
                } ${isActive ? 'scale-100' : 'scale-[1.06] brightness-[0.82]'}`}
              />

              {/* Vinheta discreta para contraste AA */}
              <div
                aria-hidden="true"
                className={`absolute inset-0 transition-opacity duration-300 ${
                  isActive
                    ? 'bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-100'
                    : 'bg-black/40 opacity-100'
                }`}
              />

              {/* Conteúdo mobile (sempre legível no painel fechado ou aberto) */}
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-3.5 text-white md:hidden">
                <div className="min-w-0">
                  <p className="truncate text-[11px] font-medium text-white/80">
                    {item.neighborhood} · {item.specLabel}
                  </p>
                  <h3 className="truncate font-display text-base font-medium leading-snug text-white">
                    {item.title}
                  </h3>
                </div>
                {isActive && (
                  <span className="inline-flex h-9 shrink-0 items-center gap-1 rounded-full bg-white/95 px-3 text-[11px] font-semibold text-[#181a18]">
                    <span>Detalhes</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                )}
              </div>

              {/* Conteúdo desktop */}
              <div className="hidden md:block">
                <span
                  aria-hidden="true"
                  className={`absolute top-4 left-4 rounded-full px-2.5 py-1 text-[11px] font-semibold backdrop-blur-xs transition-opacity duration-200 ${
                    isActive
                      ? 'bg-white/90 text-[#181a18] opacity-100'
                      : 'bg-black/45 text-white/90 opacity-90'
                  }`}
                >
                  {String(idx + 1).padStart(2, '0')}
                </span>

                <div
                  className={`absolute inset-x-0 bottom-0 p-5 text-white transition-all duration-300 ${
                    isActive
                      ? 'translate-y-0 opacity-100'
                      : 'pointer-events-none translate-y-2 opacity-0'
                  }`}
                >
                  <p className="text-xs font-medium text-white/80">
                    {item.neighborhood} · {item.specLabel}
                  </p>
                  <div className="mt-1 flex items-end justify-between gap-3">
                    <h3 className="font-display text-xl font-medium leading-tight text-white">
                      {item.title}
                    </h3>
                    <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-white px-3.5 py-2 text-xs font-semibold text-[#181a18]">
                      <span>Ver imóvel</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </div>
                </div>
              </div>
            </button>
          </div>
        );
      })}
    </div>
  );
}
