import { Building2, Heart, Home, MessageCircle, Search } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import type { NavSectionId } from '../../types/property';

interface MobileFloatingNavigationProps {
  activeSection: NavSectionId;
  favoriteCount: number;
  isCompact: boolean;
  hidden?: boolean;
  onSelect: (id: NavSectionId) => void;
}

const NAV_ITEMS: Array<{
  id: NavSectionId;
  label: string;
  ariaLabel: string;
  Icon: typeof Home;
}> = [
  { id: 'inicio', label: 'Início', ariaLabel: 'Início da página', Icon: Home },
  { id: 'buscar', label: 'Buscar', ariaLabel: 'Abrir busca e filtros', Icon: Search },
  { id: 'catalogo', label: 'Imóveis', ariaLabel: 'Ver catálogo de imóveis', Icon: Building2 },
  { id: 'favoritos', label: 'Salvos', ariaLabel: 'Ver imóveis favoritos salvos', Icon: Heart },
  { id: 'contato', label: 'Contato', ariaLabel: 'Abrir opções de contato', Icon: MessageCircle },
];

export function MobileFloatingNavigation({
  activeSection,
  favoriteCount,
  isCompact,
  hidden = false,
  onSelect,
}: MobileFloatingNavigationProps) {
  const prefersReduced = useReducedMotion();

  if (hidden) return null;

  return (
    <nav
      aria-label="Navegação principal"
      className="fixed inset-x-0 z-[var(--z-floating-nav)] mx-auto flex justify-center px-3 min-[840px]:hidden"
      style={{
        bottom: 'var(--mobile-nav-bottom)',
      }}
    >
      <motion.div
        initial={prefersReduced ? false : { opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className={`flex w-full max-w-[430px] items-center justify-between rounded-[32px] border border-[var(--border-subtle)] bg-[var(--bg-surface-nav)] px-1.5 shadow-[var(--shadow-nav)] backdrop-blur-md transition-all duration-200 ${
          isCompact ? 'h-[54px]' : 'h-[64px]'
        }`}
      >
        {NAV_ITEMS.map(({ id, label, ariaLabel, Icon }) => {
          const isActive = activeSection === id;
          const showFavCount = id === 'favoritos' && favoriteCount > 0;

          return (
            <button
              key={id}
              type="button"
              onClick={() => onSelect(id)}
              aria-label={showFavCount ? `${ariaLabel} (${favoriteCount})` : ariaLabel}
              aria-current={isActive ? 'page' : undefined}
              className="relative flex min-h-[46px] min-w-[46px] flex-1 flex-col items-center justify-center rounded-[26px] px-1 text-center transition-transform duration-150 active:scale-[0.95] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-primary)]"
            >
              {isActive && (
                <motion.span
                  layoutId={prefersReduced ? undefined : 'mobile-nav-active-pill'}
                  transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                  aria-hidden="true"
                  className="absolute inset-x-1 inset-y-1 rounded-[24px] border border-[var(--border-subtle)] bg-[var(--accent-primary-soft)]"
                />
              )}

              <span className="relative z-10 flex items-center justify-center">
                <Icon
                  className={`h-[19px] w-[19px] transition-all duration-200 ${
                    isActive
                      ? 'text-[var(--accent-primary)] stroke-[2.25]'
                      : 'text-[var(--text-secondary)] stroke-[1.75]'
                  } ${id === 'favoritos' && isActive ? 'fill-[var(--accent-primary)]/20' : ''}`}
                  aria-hidden="true"
                />
                {showFavCount && (
                  <span
                    aria-hidden="true"
                    className="absolute -top-1.5 -right-2.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[var(--accent-primary)] px-1 text-[10px] font-bold leading-none text-[var(--accent-on-primary)] tabular-nums"
                  >
                    {favoriteCount > 9 ? '9+' : favoriteCount}
                  </span>
                )}
              </span>

              <span
                className={`relative z-10 mt-0.5 text-[10.5px] leading-none transition-all duration-200 ${
                  isCompact ? 'sr-only' : ''
                } ${
                  isActive
                    ? 'font-semibold text-[var(--accent-primary)]'
                    : 'font-medium text-[var(--text-secondary)]'
                }`}
              >
                {label}
              </span>
            </button>
          );
        })}
      </motion.div>
    </nav>
  );
}
