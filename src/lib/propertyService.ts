import type { Property, PropertyFilters } from '../types/property';
import { formatTypeLabel } from './formatters';

export const DEFAULT_FILTERS: PropertyFilters = {
  query: '',
  purpose: 'todos',
  type: 'todos',
  neighborhood: 'todos',
  minBedrooms: 0,
  priceRange: 'todos',
  lifestyleTag: '',
  sort: 'relevancia',
};

export function normalizeText(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

export function countActiveFilters(filters: PropertyFilters): number {
  let count = 0;
  if (filters.query.trim()) count += 1;
  if (filters.purpose !== 'todos') count += 1;
  if (filters.type !== 'todos') count += 1;
  if (filters.neighborhood !== 'todos') count += 1;
  if (filters.minBedrooms > 0) count += 1;
  if (filters.priceRange !== 'todos') count += 1;
  if (filters.lifestyleTag) count += 1;
  return count;
}

function matchesPriceRange(property: Property, range: PropertyFilters['priceRange']): boolean {
  if (range === 'todos') return true;
  if (property.price === null) return false;

  switch (range) {
    case 'ate-500k':
      return property.purpose === 'comprar' && property.price <= 500_000;
    case '500k-900k':
      return (
        property.purpose === 'comprar' &&
        property.price > 500_000 &&
        property.price <= 900_000
      );
    case 'acima-900k':
      return property.purpose === 'comprar' && property.price > 900_000;
    case 'aluguel-ate-3k':
      return property.purpose === 'alugar' && property.price <= 3_500;
    default:
      return true;
  }
}

export function filterProperties(
  properties: Property[],
  filters: PropertyFilters,
): Property[] {
  const normalizedQuery = normalizeText(filters.query);

  const filtered = properties.filter((item) => {
    if (filters.purpose !== 'todos' && item.purpose !== filters.purpose) {
      return false;
    }

    if (filters.type !== 'todos' && item.type !== filters.type) {
      return false;
    }

    if (
      filters.neighborhood !== 'todos' &&
      normalizeText(item.neighborhood) !== normalizeText(filters.neighborhood)
    ) {
      return false;
    }

    if (filters.minBedrooms > 0 && item.bedrooms < filters.minBedrooms) {
      return false;
    }

    if (!matchesPriceRange(item, filters.priceRange)) {
      return false;
    }

    if (
      filters.lifestyleTag &&
      !item.lifestyleTags.some(
        (tag) => normalizeText(tag) === normalizeText(filters.lifestyleTag),
      )
    ) {
      return false;
    }

    if (normalizedQuery) {
      const searchable = normalizeText(
        [
          item.title,
          item.shortTitle,
          item.developmentName ?? '',
          item.neighborhood,
          item.city,
          formatTypeLabel(item.type),
          item.purpose === 'comprar' ? 'comprar venda' : 'alugar locacao',
          ...item.lifestyleTags,
        ].join(' '),
      );

      const terms = normalizedQuery.split(/\s+/).filter(Boolean);
      const allTermsMatch = terms.every((term) => searchable.includes(term));
      if (!allTermsMatch) return false;
    }

    return true;
  });

  const sorted = [...filtered];
  switch (filters.sort) {
    case 'menor-preco':
      sorted.sort((a, b) => (a.price ?? Number.MAX_SAFE_INTEGER) - (b.price ?? Number.MAX_SAFE_INTEGER));
      break;
    case 'maior-preco':
      sorted.sort((a, b) => (b.price ?? -1) - (a.price ?? -1));
      break;
    case 'maior-area':
      sorted.sort((a, b) => b.areaSqm - a.areaSqm);
      break;
    case 'relevancia':
    default:
      sorted.sort((a, b) => Number(b.featured) - Number(a.featured));
      break;
  }

  return sorted;
}

export function getUniqueNeighborhoods(properties: Property[]): string[] {
  return Array.from(new Set(properties.map((item) => item.neighborhood))).sort((a, b) =>
    a.localeCompare(b, 'pt-BR'),
  );
}
