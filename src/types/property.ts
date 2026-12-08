export type PropertyPurpose = 'comprar' | 'alugar';

export type PropertyType =
  | 'apartamento'
  | 'casa'
  | 'condominio'
  | 'terreno'
  | 'lancamento';

export type PropertySort = 'relevancia' | 'menor-preco' | 'maior-preco' | 'maior-area';

export type PriceRangeKey = 'todos' | 'ate-500k' | '500k-900k' | 'acima-900k' | 'aluguel-ate-3k';

export type NavSectionId = 'inicio' | 'buscar' | 'catalogo' | 'favoritos' | 'contato';

export interface PropertyImage {
  url: string;
  alt: string;
}

export interface Property {
  id: string;
  slug: string;
  title: string;
  shortTitle: string;
  developmentName?: string;
  purpose: PropertyPurpose;
  type: PropertyType;
  neighborhood: string;
  city: string;
  price: number | null;
  priceNote?: string;
  condoFee?: number;
  bedrooms: number;
  bathrooms: number;
  parking: number;
  areaSqm: number;
  shortCall: string;
  description: string;
  highlights: string[];
  lifestyleTags: string[];
  featured: boolean;
  isDemo: true;
  images: PropertyImage[];
}

export interface PropertyFilters {
  query: string;
  purpose: 'todos' | PropertyPurpose;
  type: 'todos' | PropertyType;
  neighborhood: string;
  minBedrooms: number;
  priceRange: PriceRangeKey;
  lifestyleTag: string;
  sort: PropertySort;
}

export interface RegionHighlight {
  id: string;
  name: string;
  subtitle: string;
  categoryLabel: string;
  imageUrl: string;
  imageAlt: string;
  filterPatch: Partial<PropertyFilters>;
  isDemo: true;
}
