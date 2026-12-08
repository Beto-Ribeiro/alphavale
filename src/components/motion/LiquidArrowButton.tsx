import { useId, useState, type ReactNode } from 'react';
import { useReducedMotion } from 'motion/react';

interface LiquidArrowButtonProps {
  children: ReactNode;
  onClick?: () => void;
  href?: string;
  variant?: 'primary' | 'surface';
  ariaLabel?: string;
  className?: string;
}

/**
 * Botão direcional inspirado na referência "Liquid Arrow Button":
 * pílula + círculo com seta SVG ligados por um filtro gooey escopado apenas na camada de fundo,
 * preservando nitidez total do texto e da seta.
 */
export function LiquidArrowButton({
  children,
  onClick,
  href,
  variant = 'primary',
  ariaLabel,
  className = '',
}: LiquidArrowButtonProps) {
  const rawId = useId().replace(/:/g, '');
  const filterId = `liquid-goo-${rawId}`;
  const prefersReduced = useReducedMotion();
  const [engaged, setEngaged] = useState(false);

  const bgColor =
    variant === 'primary' ? 'var(--accent-primary)' : 'var(--bg-surface)';
  const textColor =
    variant === 'primary' ? 'var(--accent-on-primary)' : 'var(--text-primary)';
  const borderClass =
    variant === 'surface' ? 'border border-[var(--border-strong)]' : '';

  const content = (
    <>
      {!prefersReduced && (
        <svg className="pointer-events-none absolute h-0 w-0" aria-hidden="true">
          <defs>
            <filter id={filterId}>
              <feGaussianBlur in="SourceGraphic" stdDeviation="5" result="blur" />
              <feColorMatrix
                in="blur"
                mode="matrix"
                values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 22 -9"
                result="goo"
              />
              <feComposite in="SourceGraphic" in2="goo" operator="atop" />
            </filter>
          </defs>
        </svg>
      )}

      {/* Camada de fundo líquida */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center"
        style={!prefersReduced ? { filter: `url(#${filterId})` } : undefined}
      >
        <span
          className={`h-12 flex-1 rounded-full transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${borderClass}`}
          style={{
            backgroundColor: bgColor,
            transform: engaged && !prefersReduced ? 'scaleX(1.02)' : 'scaleX(1)',
          }}
        />
        <span
          className={`h-12 w-12 shrink-0 rounded-full transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${borderClass}`}
          style={{
            backgroundColor: bgColor,
            marginLeft: engaged && !prefersReduced ? '-10px' : '6px',
            transform: engaged && !prefersReduced ? 'scale(1.04)' : 'scale(1)',
          }}
        />
      </span>

      {/* Conteúdo nítido na frente da camada gooey */}
      <span
        className="relative z-10 flex h-12 items-center"
        style={{ color: textColor }}
      >
        <span className="px-5 text-[14.5px] font-semibold tracking-[-0.01em] whitespace-nowrap sm:px-6 sm:text-[15px]">
          {children}
        </span>
        <span className="ml-1.5 flex h-12 w-12 shrink-0 items-center justify-center">
          <svg
            viewBox="0 0 20 20"
            fill="none"
            className="h-4 w-4 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={{
              transform:
                engaged && !prefersReduced ? 'rotate(-45deg)' : 'rotate(0deg)',
            }}
            aria-hidden="true"
          >
            <path
              d="M4.5 10H15.5M15.5 10L10.5 5M15.5 10L10.5 15"
              stroke="currentColor"
              strokeWidth="1.9"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      </span>
    </>
  );

  const sharedProps = {
    'aria-label': ariaLabel,
    onMouseEnter: () => setEngaged(true),
    onMouseLeave: () => setEngaged(false),
    onFocus: () => setEngaged(true),
    onBlur: () => setEngaged(false),
    onTouchStart: () => setEngaged(true),
    onTouchEnd: () => setEngaged(false),
    className: `group relative inline-flex min-h-[48px] items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent-primary)] active:scale-[0.98] transition-transform duration-150 ${className}`,
  };

  if (href) {
    return (
      <a href={href} {...sharedProps}>
        {content}
      </a>
    );
  }

  return (
    <button type="button" onClick={onClick} {...sharedProps}>
      {content}
    </button>
  );
}
