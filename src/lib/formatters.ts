import type { PropertyPurpose, PropertyType } from '../types/property';

const BRL_FORMATTER = new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL',
  maximumFractionDigits: 0,
});

export function formatCurrencyBRL(price: number | null, purpose: PropertyPurpose): string {
  if (price === null) {
    return 'Consulte';
  }
  const formatted = BRL_FORMATTER.format(price);
  return purpose === 'alugar' ? `${formatted}/mês` : formatted;
}

export function formatCondoFee(fee?: number): string | null {
  if (!fee) return null;
  return `${BRL_FORMATTER.format(fee)} cond.`;
}

export function formatPurposeLabel(purpose: PropertyPurpose): string {
  return purpose === 'comprar' ? 'Compra' : 'Locação';
}

export function formatTypeLabel(type: PropertyType): string {
  const labels: Record<PropertyType, string> = {
    apartamento: 'Apartamento',
    casa: 'Casa',
    condominio: 'Condomínio',
    terreno: 'Terreno',
    lancamento: 'Lançamento',
  };
  return labels[type];
}

export function formatSpecsSummary(
  bedrooms: number,
  bathrooms: number,
  parking: number,
  areaSqm: number,
): string {
  const parts: string[] = [];
  if (bedrooms > 0) parts.push(`${bedrooms} ${bedrooms === 1 ? 'qt' : 'qts'}`);
  if (bathrooms > 0) parts.push(`${bathrooms} ${bathrooms === 1 ? 'ban' : 'ban'}`);
  if (parking > 0) parts.push(`${parking} ${parking === 1 ? 'vg' : 'vgs'}`);
  parts.push(`${areaSqm} m²`);
  return parts.join(' · ');
}

export function buildResponsiveImage(baseUrl: string): {
  src: string;
  srcSet: string;
} {
  const cleanBase = baseUrl.split('?')[0];
  const makeUrl = (width: number) =>
    `${cleanBase}?auto=format&fit=crop&w=${width}&q=80`;
  return {
    src: makeUrl(800),
    srcSet: `${makeUrl(400)} 400w, ${makeUrl(800)} 800w, ${makeUrl(1200)} 1200w`,
  };
}
