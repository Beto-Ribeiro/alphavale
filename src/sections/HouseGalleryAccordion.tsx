import type { Property } from '../types/property';
import {
  ImageAccordion,
  type AccordionHouseItem,
} from '../components/motion/ImageAccordion';
import { MotionSection } from '../components/motion/MotionSection';

interface HouseGalleryAccordionProps {
  properties: Property[];
  onSelectProperty: (property: Property) => void;
  onExploreHouses: () => void;
}

const HOUSE_ITEMS: AccordionHouseItem[] = [
  {
    id: 'acc-01',
    title: 'Casa térrea com pátio interno',
    neighborhood: 'Jardim das Nações',
    specLabel: '3 suítes · 235 m²',
    imageUrl: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c',
    imageAlt: 'Casa térrea contemporânea iluminada ao entardecer com jardim frontal',
    propertyId: 'av-01',
  },
  {
    id: 'acc-02',
    title: 'Sobrado claro com quintal',
    neighborhood: 'Vila Jaboticabeira',
    specLabel: '3 quartos · 196 m²',
    imageUrl: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914',
    imageAlt: 'Sobrado residencial claro com paisagismo discreto',
    propertyId: 'av-03',
  },
  {
    id: 'acc-03',
    title: 'Residência em condomínio fechado',
    neighborhood: 'Morada dos Nobres',
    specLabel: '4 suítes · 310 m²',
    imageUrl: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9',
    imageAlt: 'Casa em condomínio fechado com piscina e área de lazer',
    propertyId: 'av-04',
  },
  {
    id: 'acc-04',
    title: 'Casa acolhedora para locação',
    neighborhood: 'Jardim Eulália',
    specLabel: '3 quartos · 148 m²',
    imageUrl: 'https://images.unsplash.com/photo-1570129477492-45c003edd2be',
    imageAlt: 'Casa residencial com jardim bem cuidado e varanda frontal',
    propertyId: 'av-07',
  },
  {
    id: 'acc-05',
    title: 'Casa em vila reservada',
    neighborhood: 'Jardim das Nações',
    specLabel: '3 quartos · 185 m²',
    imageUrl: 'https://images.unsplash.com/photo-1613977257363-707ba9348227',
    imageAlt: 'Casa de condomínio com fachada contemporânea',
    propertyId: 'av-10',
  },
  {
    id: 'acc-06',
    title: 'Fachada contemporânea em Taubaté',
    neighborhood: 'Curadoria de casas · Exemplo',
    specLabel: 'Projetos residenciais',
    imageUrl: 'https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6',
    imageAlt: 'Fachada residencial contemporânea cercada por área verde',
  },
];

export function HouseGalleryAccordion({
  properties,
  onSelectProperty,
  onExploreHouses,
}: HouseGalleryAccordionProps) {
  const handleOpen = (item: AccordionHouseItem) => {
    const match = item.propertyId
      ? properties.find((prop) => prop.id === item.propertyId)
      : undefined;
    if (match) {
      onSelectProperty(match);
    } else {
      onExploreHouses();
    }
  };

  return (
    <MotionSection
      id="casas-galeria"
      ariaLabelledBy="houses-accordion-heading"
      className="py-10 min-[840px]:py-14"
    >
      <div className="container-editorial">
        <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-xs font-semibold tracking-[0.06em] text-[var(--text-muted)] uppercase">
              Arquitetura residencial · Exemplos
            </p>
            <h2
              id="houses-accordion-heading"
              className="mt-1 font-display text-[clamp(1.65rem,4vw,2.3rem)] font-medium text-[var(--text-primary)]"
            >
              Casas para conhecer de perto
            </h2>
          </div>

          <button
            type="button"
            onClick={onExploreHouses}
            className="min-h-[44px] rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--bg-surface-subtle)]"
          >
            Filtrar só casas
          </button>
        </div>

        <ImageAccordion items={HOUSE_ITEMS} onOpenItem={handleOpen} />
      </div>
    </MotionSection>
  );
}
