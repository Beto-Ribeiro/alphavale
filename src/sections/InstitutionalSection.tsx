import { INSTITUTIONAL_COPY } from '../data/brand';
import { LiquidArrowButton } from '../components/motion/LiquidArrowButton';
import { MotionSection } from '../components/motion/MotionSection';
import { ResponsiveImage } from '../components/ui/ResponsiveImage';

interface InstitutionalSectionProps {
  onGoToContact: () => void;
}

export function InstitutionalSection({ onGoToContact }: InstitutionalSectionProps) {
  return (
    <MotionSection
      id="sobre"
      ariaLabelledBy="institutional-heading"
      className="py-10 min-[840px]:py-16"
    >
      <div className="container-editorial">
        <div className="grid grid-cols-1 items-center gap-6 overflow-hidden rounded-[var(--radius-xl)] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 shadow-[var(--shadow-sm)] sm:p-7 lg:grid-cols-[0.95fr_1.05fr] lg:gap-10">
          <div className="relative aspect-[16/11] w-full overflow-hidden rounded-[var(--radius-lg)] bg-[var(--bg-surface-subtle)]">
            <ResponsiveImage
              baseUrl="https://images.unsplash.com/photo-1600585154526-990dced4db0d"
              alt="Fachada residencial com linhas arquitetônicas e jardim"
              sizes="(max-width: 1024px) 100vw, 45vw"
              className="h-full w-full"
            />
          </div>

          <div className="flex flex-col items-start">
            <span className="text-xs font-semibold tracking-[0.06em] text-[var(--text-muted)] uppercase">
              {INSTITUTIONAL_COPY.eyebrow}
            </span>

            <h2
              id="institutional-heading"
              className="mt-2 font-display text-[clamp(1.6rem,3.6vw,2.25rem)] font-medium leading-[1.15] text-[var(--text-primary)]"
            >
              {INSTITUTIONAL_COPY.title}
            </h2>

            <p className="mt-3 max-w-[48ch] text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
              {INSTITUTIONAL_COPY.body}
            </p>

            <div className="mt-5 grid w-full grid-cols-1 gap-3 sm:grid-cols-2">
              {INSTITUTIONAL_COPY.differentials.map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3.5"
                >
                  <h3 className="text-sm font-semibold text-[var(--text-primary)]">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-6">
              <LiquidArrowButton
                onClick={onGoToContact}
                ariaLabel="Ir para a área de contato"
              >
                {INSTITUTIONAL_COPY.cta}
              </LiquidArrowButton>
            </div>
          </div>
        </div>
      </div>
    </MotionSection>
  );
}
