import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Heart, Share2 } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import type { NavSectionId, PropertyFilters } from '../../types/property';
import type { ThemeMode } from '../../hooks/useTheme';
import { DEMO_REGIONS } from '../../data/regions';
import { ThemeToggle } from '../ui/ThemeToggle';
import { ResponsiveImage } from '../ui/ResponsiveImage';

interface SiteHeaderProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
  isScrolled: boolean;
  activeSection: NavSectionId;
  favoriteCount: number;
  onNavigateSection: (section: 'inicio' | 'catalogo' | 'regioes' | 'contato') => void;
  onOpenFavorites: () => void;
  onApplyFilterPatch: (patch: Partial<PropertyFilters>) => void;
}

type DropdownKey = 'imoveis' | 'regioes' | null;

const PROPERTY_MENU_ITEMS: Array<{
  title: string;
  subtitle: string;
  imageUrl: string;
  patch: Partial<PropertyFilters>;
}> = [
  {
    title: 'Casas e sobrados',
    subtitle: 'Quintal, jardim privativo e plantas térreas',
    imageUrl: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c',
    patch: { type: 'casa', purpose: 'todos' },
  },
  {
    title: 'Apartamentos',
    subtitle: 'Opções de 2 e 3 quartos perto de serviços',
    imageUrl: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c',
    patch: { type: 'apartamento', purpose: 'todos' },
  },
  {
    title: 'Em condomínio',
    subtitle: 'Portaria, áreas verdes e lotes selecionados',
    imageUrl: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9',
    patch: { type: 'condominio', purpose: 'todos' },
  },
  {
    title: 'Para alugar',
    subtitle: 'Imóveis prontos para entrar em Taubaté',
    imageUrl: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267',
    patch: { purpose: 'alugar', type: 'todos' },
  },
];

export function SiteHeader({
  theme,
  onToggleTheme,
  isScrolled,
  activeSection,
  favoriteCount,
  onNavigateSection,
  onOpenFavorites,
  onApplyFilterPatch,
}: SiteHeaderProps) {
  const [openMenu, setOpenMenu] = useState<DropdownKey>(null);
  const [previewUrl, setPreviewUrl] = useState<string>(PROPERTY_MENU_ITEMS[0].imageUrl);
  const [copiedShare, setCopiedShare] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpenMenu(null);
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleKey);
    };
  }, []);

  const handleShare = async () => {
    try {
      if (navigator.share) {
        await navigator.share({
          title: 'Alpha Vale Imobiliária — Taubaté, SP (Demonstração)',
          url: window.location.href,
        });
        return;
      }
      await navigator.clipboard?.writeText(window.location.href);
      setCopiedShare(true);
      window.setTimeout(() => setCopiedShare(false), 2000);
    } catch {
      // Usuário cancelou compartilhamento nativo
    }
  };

  return (
    <header
      ref={headerRef}
      className="fixed inset-x-0 top-0 z-[var(--z-header)] pointer-events-none"
    >
      {/* CABEÇALHO MOBILE MÍNIMO (< 840px) — Sem menu hambúrguer, navegação principal fica na barra inferior */}
      <div className="pointer-events-auto flex h-[var(--mobile-header-height)] items-center justify-between border-b border-[var(--border-subtle)] bg-[var(--bg-surface-nav)] px-4 backdrop-blur-md min-[840px]:hidden">
        <a
          href="#inicio"
          onClick={(e) => {
            e.preventDefault();
            onNavigateSection('inicio');
          }}
          className="flex min-h-[44px] items-center gap-2.5 focus-visible:outline-2"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--accent-primary)] font-display text-sm font-semibold text-[var(--accent-on-primary)]">
            AV
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-display text-[17px] font-semibold tracking-[-0.02em] text-[var(--text-primary)]">
              Alpha Vale
            </span>
            <span className="text-[10px] font-medium tracking-[0.06em] text-[var(--text-muted)] uppercase">
              Taubaté · Demo
            </span>
          </span>
        </a>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={handleShare}
            aria-label="Compartilhar demonstração"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-surface-subtle)]"
          >
            <Share2 className="h-[17px] w-[17px]" aria-hidden="true" />
          </button>
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
        </div>
      </div>

      {copiedShare && (
        <div
          role="status"
          aria-live="polite"
          className="mx-auto mt-2 w-fit rounded-full bg-[var(--text-primary)] px-3.5 py-1.5 text-xs font-medium text-[var(--bg-canvas)] shadow-[var(--shadow-sm)] min-[840px]:hidden"
        >
          Link copiado
        </div>
      )}

      {/* CABEÇALHO DESKTOP LIQUID UI 2.0 (>= 840px) — Condensa em cápsula ao rolar */}
      <div className="hidden min-[840px]:flex justify-center px-6 pt-3">
        <div
          onMouseLeave={() => setOpenMenu(null)}
          className={`pointer-events-auto relative flex items-center justify-between transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            isScrolled
              ? 'w-full max-w-[820px] rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface-nav)] px-3.5 py-1.5 shadow-[var(--shadow-nav)] backdrop-blur-md'
              : 'w-full max-w-[var(--container-max)] rounded-2xl border border-transparent bg-transparent px-2 py-2'
          }`}
        >
          <a
            href="#inicio"
            onClick={(e) => {
              e.preventDefault();
              onNavigateSection('inicio');
            }}
            className="flex min-h-[44px] items-center gap-2.5 rounded-full px-2"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--accent-primary)] font-display text-sm font-semibold text-[var(--accent-on-primary)]">
              AV
            </span>
            <span className="flex items-baseline gap-2">
              <span className="font-display text-lg font-semibold text-[var(--text-primary)]">
                Alpha Vale
              </span>
              <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface-subtle)] px-2 py-0.5 text-[10px] font-semibold tracking-wider text-[var(--text-secondary)] uppercase">
                Demo
              </span>
            </span>
          </a>

          <nav aria-label="Navegação principal desktop" className="flex items-center gap-1">
            <a
              href="#inicio"
              onClick={(e) => {
                e.preventDefault();
                setOpenMenu(null);
                onNavigateSection('inicio');
              }}
              aria-current={activeSection === 'inicio' ? 'page' : undefined}
              className={`min-h-[44px] inline-flex items-center rounded-full px-3.5 text-sm font-medium transition-colors ${
                activeSection === 'inicio'
                  ? 'bg-[var(--bg-surface-subtle)] text-[var(--text-primary)]'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              Início
            </a>

            <div className="relative">
              <button
                type="button"
                aria-expanded={openMenu === 'imoveis'}
                aria-haspopup="true"
                onMouseEnter={() => {
                  setOpenMenu('imoveis');
                  setPreviewUrl(PROPERTY_MENU_ITEMS[0].imageUrl);
                }}
                onClick={() => {
                  if (openMenu === 'imoveis') {
                    setOpenMenu(null);
                    onNavigateSection('catalogo');
                  } else {
                    setOpenMenu('imoveis');
                    setPreviewUrl(PROPERTY_MENU_ITEMS[0].imageUrl);
                  }
                }}
                className={`min-h-[44px] inline-flex items-center gap-1 rounded-full px-3.5 text-sm font-medium transition-colors ${
                  activeSection === 'catalogo' || openMenu === 'imoveis'
                    ? 'bg-[var(--bg-surface-subtle)] text-[var(--text-primary)]'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                <span>Imóveis</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-200 ${
                    openMenu === 'imoveis' ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>
            </div>

            <div className="relative">
              <button
                type="button"
                aria-expanded={openMenu === 'regioes'}
                aria-haspopup="true"
                onMouseEnter={() => {
                  setOpenMenu('regioes');
                  setPreviewUrl(DEMO_REGIONS[0].imageUrl);
                }}
                onClick={() => {
                  if (openMenu === 'regioes') {
                    setOpenMenu(null);
                    onNavigateSection('regioes');
                  } else {
                    setOpenMenu('regioes');
                    setPreviewUrl(DEMO_REGIONS[0].imageUrl);
                  }
                }}
                className={`min-h-[44px] inline-flex items-center gap-1 rounded-full px-3.5 text-sm font-medium transition-colors ${
                  openMenu === 'regioes'
                    ? 'bg-[var(--bg-surface-subtle)] text-[var(--text-primary)]'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                <span>Regiões</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-200 ${
                    openMenu === 'regioes' ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>
            </div>

            <a
              href="#contato"
              onClick={(e) => {
                e.preventDefault();
                setOpenMenu(null);
                onNavigateSection('contato');
              }}
              aria-current={activeSection === 'contato' ? 'page' : undefined}
              className={`min-h-[44px] inline-flex items-center rounded-full px-3.5 text-sm font-medium transition-colors ${
                activeSection === 'contato'
                  ? 'bg-[var(--bg-surface-subtle)] text-[var(--text-primary)]'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              Contato
            </a>
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onOpenFavorites}
              aria-label={`Abrir imóveis salvos (${favoriteCount})`}
              className="relative inline-flex h-11 items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--bg-surface-subtle)]"
            >
              <Heart className="h-4 w-4" aria-hidden="true" />
              <span className="tabular-nums">{favoriteCount}</span>
            </button>

            <ThemeToggle theme={theme} onToggle={onToggleTheme} />

            <button
              type="button"
              onClick={() => onNavigateSection('contato')}
              className="min-h-[44px] rounded-full bg-[var(--accent-primary)] px-4 text-sm font-semibold text-[var(--accent-on-primary)] transition-colors hover:bg-[var(--accent-primary-hover)]"
            >
              Conversar
            </button>
          </div>

          {/* Dropdown fluido compartilhado (Liquid UI 2.0) */}
          <AnimatePresence>
            {openMenu && (
              <motion.div
                key={openMenu}
                initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 8, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 6, scale: 0.98 }}
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                className="absolute top-[calc(100%+10px)] left-1/2 z-[var(--z-dropdown)] w-[600px] -translate-x-1/2 overflow-hidden rounded-[var(--radius-lg)] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3 shadow-[var(--shadow-md)]"
              >
                <div className="grid grid-cols-[1.25fr_1fr] gap-3">
                  <div className="flex flex-col gap-1">
                    {openMenu === 'imoveis'
                      ? PROPERTY_MENU_ITEMS.map((item) => (
                          <button
                            key={item.title}
                            type="button"
                            onMouseEnter={() => setPreviewUrl(item.imageUrl)}
                            onFocus={() => setPreviewUrl(item.imageUrl)}
                            onClick={() => {
                              onApplyFilterPatch(item.patch);
                              setOpenMenu(null);
                              onNavigateSection('catalogo');
                            }}
                            className="flex min-h-[48px] flex-col items-start rounded-xl px-3 py-2 text-left transition-colors hover:bg-[var(--bg-surface-subtle)]"
                          >
                            <span className="text-sm font-semibold text-[var(--text-primary)]">
                              {item.title}
                            </span>
                            <span className="text-xs text-[var(--text-muted)]">
                              {item.subtitle}
                            </span>
                          </button>
                        ))
                      : DEMO_REGIONS.slice(0, 4).map((region) => (
                          <button
                            key={region.id}
                            type="button"
                            onMouseEnter={() => setPreviewUrl(region.imageUrl)}
                            onFocus={() => setPreviewUrl(region.imageUrl)}
                            onClick={() => {
                              onApplyFilterPatch(region.filterPatch);
                              setOpenMenu(null);
                              onNavigateSection('catalogo');
                            }}
                            className="flex min-h-[48px] flex-col items-start rounded-xl px-3 py-2 text-left transition-colors hover:bg-[var(--bg-surface-subtle)]"
                          >
                            <span className="text-sm font-semibold text-[var(--text-primary)]">
                              {region.name}
                            </span>
                            <span className="text-xs text-[var(--text-muted)]">
                              {region.subtitle}
                            </span>
                          </button>
                        ))}
                  </div>

                  <div className="relative overflow-hidden rounded-xl bg-[var(--bg-surface-subtle)]">
                    <ResponsiveImage
                      baseUrl={previewUrl}
                      alt="Prévia fotográfica da categoria selecionada"
                      sizes="240px"
                      className="h-full min-h-[210px] w-full"
                    />
                    <span className="absolute bottom-2.5 left-2.5 rounded-full bg-[var(--bg-surface-nav)] px-2.5 py-1 text-[11px] font-medium text-[var(--text-primary)]">
                      Taubaté · Exemplo
                    </span>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </header>
  );
}
