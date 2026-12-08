import { BRAND_INFO } from '../../data/brand';

interface SiteFooterProps {
  onNavigateSection: (section: 'inicio' | 'catalogo' | 'regioes' | 'contato') => void;
}

export function SiteFooter({ onNavigateSection }: SiteFooterProps) {
  return (
    <footer className="mobile-nav-bottom-space border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] pt-10">
      <div className="container-editorial">
        <div className="flex flex-col gap-6 pb-8 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--accent-primary)] font-display text-sm font-semibold text-[var(--accent-on-primary)]">
                AV
              </span>
              <span className="font-display text-lg font-semibold text-[var(--text-primary)]">
                {BRAND_INFO.legalName}
              </span>
            </div>
            <p className="mt-2 max-w-[44ch] text-xs leading-relaxed text-[var(--text-secondary)]">
              {BRAND_INFO.city}, {BRAND_INFO.state} · {BRAND_INFO.cnaeDescription}.
            </p>
            <p className="mt-2 max-w-[54ch] text-xs leading-relaxed text-[var(--text-muted)]">
              {BRAND_INFO.demoNotice}
            </p>
          </div>

          <nav aria-label="Navegação do rodapé" className="flex flex-wrap gap-x-5 gap-y-2">
            <a
              href="#inicio"
              onClick={(e) => {
                e.preventDefault();
                onNavigateSection('inicio');
              }}
              className="min-h-[44px] inline-flex items-center text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            >
              Início
            </a>
            <a
              href="#catalogo"
              onClick={(e) => {
                e.preventDefault();
                onNavigateSection('catalogo');
              }}
              className="min-h-[44px] inline-flex items-center text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            >
              Imóveis
            </a>
            <a
              href="#regioes"
              onClick={(e) => {
                e.preventDefault();
                onNavigateSection('regioes');
              }}
              className="min-h-[44px] inline-flex items-center text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            >
              Regiões
            </a>
            <a
              href="#contato"
              onClick={(e) => {
                e.preventDefault();
                onNavigateSection('contato');
              }}
              className="min-h-[44px] inline-flex items-center text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            >
              Contato
            </a>
          </nav>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-subtle)] py-4 text-[11px] text-[var(--text-muted)]">
          <span>
            Identidade visual provisória e CRECI/contatos oficiais pendentes de confirmação.
          </span>
          <span>Proposta frontend · Sem rastreadores ou cookies de terceiros</span>
        </div>
      </div>
    </footer>
  );
}
