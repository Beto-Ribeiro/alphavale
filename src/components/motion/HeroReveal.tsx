import { useEffect, useRef, useState } from 'react';
import { Eye, Layers } from 'lucide-react';
import { useReducedMotion } from 'motion/react';
import { ResponsiveImage } from '../ui/ResponsiveImage';

interface HeroRevealProps {
  imageUrl: string;
  imageAlt: string;
}

/**
 * Quadro interativo inspirado em "Liquid Cursor Reveal":
 * mostra a planta arquitetônica como base e revela a fotografia real por uma máscara orgânica.
 * Funciona com cursor no desktop, arraste por toque no mobile e botão visível acessível.
 */
export function HeroReveal({ imageUrl, imageAlt }: HeroRevealProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  const [fullPhoto, setFullPhoto] = useState(false);
  const [maskPos, setMaskPos] = useState({ x: 64, y: 48 });
  const targetRef = useRef({ x: 64, y: 48 });
  const currentRef = useRef({ x: 64, y: 48 });
  const rafRef = useRef<number | null>(null);
  const activePointerRef = useRef(false);

  useEffect(() => {
    if (prefersReduced || fullPhoto) return;

    const tick = () => {
      const dx = targetRef.current.x - currentRef.current.x;
      const dy = targetRef.current.y - currentRef.current.y;

      currentRef.current.x += dx * 0.14;
      currentRef.current.y += dy * 0.14;

      setMaskPos({
        x: Math.round(currentRef.current.x * 10) / 10,
        y: Math.round(currentRef.current.y * 10) / 10,
      });

      if (activePointerRef.current || Math.abs(dx) > 0.15 || Math.abs(dy) > 0.15) {
        rafRef.current = window.requestAnimationFrame(tick);
      } else {
        rafRef.current = null;
      }
    };

    if (activePointerRef.current && rafRef.current === null) {
      rafRef.current = window.requestAnimationFrame(tick);
    }

    return () => {
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
  }, [prefersReduced, fullPhoto]);

  const updateTargetFromClient = (clientX: number, clientY: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;

    const x = Math.max(8, Math.min(92, ((clientX - rect.left) / rect.width) * 100));
    const y = Math.max(10, Math.min(90, ((clientY - rect.top) / rect.height) * 100));
    targetRef.current = { x, y };

    if (prefersReduced) {
      setMaskPos({ x, y });
      return;
    }

    if (rafRef.current === null) {
      activePointerRef.current = true;
      rafRef.current = window.requestAnimationFrame(() => {
        const dx = targetRef.current.x - currentRef.current.x;
        const dy = targetRef.current.y - currentRef.current.y;
        currentRef.current.x += dx * 0.16;
        currentRef.current.y += dy * 0.16;
        setMaskPos({ x: currentRef.current.x, y: currentRef.current.y });
        rafRef.current = null;
      });
    }
  };

  const clipRadius = fullPhoto ? '145%' : '38%';
  const maskGradient = fullPhoto
    ? 'none'
    : `radial-gradient(ellipse ${clipRadius} 46% at ${maskPos.x}% ${maskPos.y}%, #000 62%, rgba(0,0,0,0.45) 82%, transparent 100%)`;

  return (
    <div
      ref={containerRef}
      onPointerMove={(e) => {
        if (fullPhoto) return;
        activePointerRef.current = true;
        updateTargetFromClient(e.clientX, e.clientY);
      }}
      onPointerLeave={() => {
        activePointerRef.current = false;
      }}
      onTouchMove={(e) => {
        if (fullPhoto || e.touches.length === 0) return;
        updateTargetFromClient(e.touches[0].clientX, e.touches[0].clientY);
      }}
      className="relative aspect-[16/11] w-full overflow-hidden rounded-[var(--radius-xl)] border border-[var(--border-subtle)] bg-[var(--bg-surface-subtle)] shadow-[var(--shadow-md)] select-none sm:aspect-[16/10] lg:aspect-[5/4]"
    >
      {/* Camada Base: Planta arquitetônica vetorial limpa */}
      <div
        aria-hidden="true"
        className="absolute inset-0 flex items-center justify-center bg-[var(--bg-surface-subtle)] p-4 sm:p-7"
      >
        <svg
          viewBox="0 0 600 440"
          className="h-full w-full text-[var(--text-muted)]"
          fill="none"
        >
          {/* Grade técnica sutil */}
          <path
            d="M40 40H560V400H40V40Z"
            stroke="currentColor"
            strokeOpacity="0.24"
            strokeWidth="1.2"
          />
          <path
            d="M40 160H560M40 280H560M200 40V400M380 40V400"
            stroke="currentColor"
            strokeOpacity="0.1"
            strokeDasharray="4 6"
          />
          {/* Paredes da planta baixa */}
          <path
            d="M80 86H520V354H80V86Z"
            stroke="var(--text-primary)"
            strokeOpacity="0.58"
            strokeWidth="2.5"
          />
          <path
            d="M250 86V228H80M250 184H404V354M404 210H520M166 228V354"
            stroke="var(--text-primary)"
            strokeOpacity="0.45"
            strokeWidth="2"
          />
          {/* Aberturas e varanda */}
          <path
            d="M286 354H372"
            stroke="var(--accent-primary)"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <path
            d="M116 86H198"
            stroke="var(--accent-primary)"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <rect
            x="278"
            y="116"
            width="92"
            height="42"
            rx="4"
            stroke="currentColor"
            strokeOpacity="0.32"
            strokeWidth="1.5"
          />
          {/* Legendas discretas de planta */}
          <text x="102" y="156" fill="currentColor" fontSize="13" fontFamily="sans-serif">
            ESTAR INTEGRADO
          </text>
          <text x="274" y="286" fill="currentColor" fontSize="13" fontFamily="sans-serif">
            VARANDA + JARDIM
          </text>
          <text x="424" y="152" fill="currentColor" fontSize="13" fontFamily="sans-serif">
            SUÍTE
          </text>
          <text x="102" y="328" fill="currentColor" fontSize="11" fontFamily="sans-serif" opacity="0.75">
            ESCALA CONCEITUAL · EXEMPLO
          </text>
        </svg>
      </div>

      {/* Camada Superior: Fotografia real revelada por máscara orgânica */}
      <div
        className="absolute inset-0 transition-[clip-path] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
        style={
          fullPhoto
            ? undefined
            : {
                WebkitMaskImage: maskGradient,
                maskImage: maskGradient,
              }
        }
      >
        <ResponsiveImage
          baseUrl={imageUrl}
          alt={imageAlt}
          priority
          sizes="(max-width: 840px) 100vw, 52vw"
          className="h-full w-full"
        />
      </div>

      {/* Etiqueta discreta + controle visível acessível (não depende de hover) */}
      <div className="absolute inset-x-3 bottom-3 flex flex-wrap items-center justify-between gap-2">
        <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface-nav)] px-3 py-1.5 text-[11px] font-medium text-[var(--text-primary)] shadow-[var(--shadow-xs)] backdrop-blur-sm">
          {fullPhoto ? 'Vista fotográfica' : 'Arraste ou passe o cursor para revelar'}
        </span>

        <button
          type="button"
          onClick={() => setFullPhoto((prev) => !prev)}
          aria-pressed={fullPhoto}
          className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface-nav)] px-3.5 text-xs font-semibold text-[var(--text-primary)] shadow-[var(--shadow-xs)] backdrop-blur-sm transition-colors hover:bg-[var(--bg-surface)]"
        >
          {fullPhoto ? (
            <>
              <Layers className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Ver planta</span>
            </>
          ) : (
            <>
              <Eye className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Abrir foto</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}
