import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { DEMO_PROPERTIES } from './data/properties';
import { DEMO_REGIONS } from './data/regions';
import {
  DEFAULT_FILTERS,
  filterProperties,
  getUniqueNeighborhoods,
} from './lib/propertyService';
import type { NavSectionId, Property, PropertyFilters } from './types/property';
import { useTheme } from './hooks/useTheme';
import { useFavorites } from './hooks/useFavorites';
import { useActiveSection } from './hooks/useActiveSection';
import { useScrollState } from './hooks/useScrollState';

import { CinematicPreloader } from './components/motion/CinematicPreloader';
import { SiteHeader } from './components/layout/SiteHeader';
import { SiteFooter } from './components/layout/SiteFooter';
import { MobileFloatingNavigation } from './components/navigation/MobileFloatingNavigation';
import { ContactSheet } from './components/navigation/ContactSheet';
import { FilterSheet } from './components/search/FilterSheet';
import { PropertyGrid } from './components/property/PropertyGrid';
import { PropertyDetails } from './components/property/PropertyDetails';
import { FavoritesSheet } from './components/property/FavoritesSheet';

import { HeroSection } from './sections/HeroSection';
import { FeaturedCarousel } from './sections/FeaturedCarousel';
import { InstitutionalSection } from './sections/InstitutionalSection';
import { RegionExplorer } from './sections/RegionExplorer';
import { HouseGalleryAccordion } from './sections/HouseGalleryAccordion';
import { ContactCTA } from './sections/ContactCTA';

function findPropertyByHash(): Property | null {
  if (typeof window === 'undefined') return null;
  const hash = window.location.hash;
  if (!hash.startsWith('#imovel/')) return null;
  const slug = hash.replace('#imovel/', '').trim();
  return DEMO_PROPERTIES.find((item) => item.slug === slug) ?? null;
}

export function App() {
  const { theme, toggleTheme } = useTheme();
  const { favoriteIds, favoriteCount, toggleFavorite, isFavorite } = useFavorites();
  const { isScrolled, isScrollingDown } = useScrollState();

  const [filters, setFilters] = useState<PropertyFilters>(DEFAULT_FILTERS);
  const [filterSheetOpen, setFilterSheetOpen] = useState(false);
  const [favoritesSheetOpen, setFavoritesSheetOpen] = useState(false);
  const [contactSheetOpen, setContactSheetOpen] = useState(false);
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(findPropertyByHash);
  const [contactSubject, setContactSubject] = useState<string | undefined>(undefined);
  const [, setPreloaderDone] = useState(false);
  const savedScrollYRef = useRef<number | null>(null);

  const neighborhoods = useMemo(() => getUniqueNeighborhoods(DEMO_PROPERTIES), []);
  const featuredProperties = useMemo(
    () => DEMO_PROPERTIES.filter((item) => item.featured),
    [],
  );
  const filteredProperties = useMemo(
    () => filterProperties(DEMO_PROPERTIES, filters),
    [filters],
  );
  const favoriteProperties = useMemo(
    () => DEMO_PROPERTIES.filter((item) => favoriteIds.includes(item.id)),
    [favoriteIds],
  );

  const overrideNav: NavSectionId | null = filterSheetOpen
    ? 'buscar'
    : favoritesSheetOpen
      ? 'favoritos'
      : contactSheetOpen
        ? 'contato'
        : null;

  const activeSection = useActiveSection(overrideNav);

  // Sincroniza hash #imovel/<slug> preservando scroll e filtros ao voltar
  useEffect(() => {
    const onHashChange = () => {
      setSelectedProperty(findPropertyByHash());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const openPropertyDetails = useCallback((property: Property) => {
    savedScrollYRef.current = window.scrollY;
    setSelectedProperty(property);
    try {
      window.history.replaceState(null, '', `#imovel/${property.slug}`);
    } catch {
      window.location.hash = `imovel/${property.slug}`;
    }
  }, []);

  const closePropertyDetails = useCallback(() => {
    const restoreY = savedScrollYRef.current;
    setSelectedProperty(null);
    if (window.location.hash.startsWith('#imovel/')) {
      try {
        window.history.replaceState(null, '', window.location.pathname + window.location.search);
      } catch {
        window.location.hash = '';
      }
    }
    if (restoreY !== null) {
      window.requestAnimationFrame(() => {
        window.scrollTo({ top: restoreY, behavior: 'instant' as ScrollBehavior });
      });
    }
  }, []);

  const scrollToSection = useCallback((id: string) => {
    if (id === 'inicio') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const updateFilters = useCallback((patch: Partial<PropertyFilters>) => {
    setFilters((prev) => ({ ...prev, ...patch }));
  }, []);

  const clearFilters = useCallback(() => {
    setFilters(DEFAULT_FILTERS);
  }, []);

  const handleMobileNavSelect = useCallback(
    (id: NavSectionId) => {
      if (id === 'buscar') {
        setFilterSheetOpen(true);
        return;
      }
      if (id === 'favoritos') {
        setFavoritesSheetOpen(true);
        return;
      }
      if (id === 'contato') {
        setContactSheetOpen(true);
        return;
      }
      scrollToSection(id);
    },
    [scrollToSection],
  );

  return (
    <MotionConfig reducedMotion="user">
      <a href="#conteudo-principal" className="skip-link">
        Pular para o conteúdo principal
      </a>

      <CinematicPreloader onComplete={() => setPreloaderDone(true)} />

      <SiteHeader
        theme={theme}
        onToggleTheme={toggleTheme}
        isScrolled={isScrolled}
        activeSection={activeSection}
        favoriteCount={favoriteCount}
        onNavigateSection={(sec) => scrollToSection(sec)}
        onOpenFavorites={() => setFavoritesSheetOpen(true)}
        onApplyFilterPatch={updateFilters}
      />

      <main id="conteudo-principal">
        <HeroSection
          filters={filters}
          totalResults={filteredProperties.length}
          featuredStrip={featuredProperties}
          onChangeFilters={updateFilters}
          onOpenFilters={() => setFilterSheetOpen(true)}
          onSearchSubmit={() => scrollToSection('catalogo')}
          onClearFilters={clearFilters}
          onExploreCatalog={() => scrollToSection('catalogo')}
          onGoToContact={() => scrollToSection('contato')}
          onSelectProperty={openPropertyDetails}
        />

        <FeaturedCarousel
          properties={featuredProperties}
          onSelectProperty={openPropertyDetails}
        />

        <PropertyGrid
          properties={filteredProperties}
          filters={filters}
          isFavorite={isFavorite}
          onToggleFavorite={toggleFavorite}
          onSelectProperty={openPropertyDetails}
          onChangeFilters={updateFilters}
          onClearFilters={clearFilters}
          onOpenFilters={() => setFilterSheetOpen(true)}
        />

        <RegionExplorer
          regions={DEMO_REGIONS}
          onSelectRegion={(patch) => {
            setFilters({ ...DEFAULT_FILTERS, ...patch });
            scrollToSection('catalogo');
          }}
        />

        <HouseGalleryAccordion
          properties={DEMO_PROPERTIES}
          onSelectProperty={openPropertyDetails}
          onExploreHouses={() => {
            setFilters({ ...DEFAULT_FILTERS, type: 'casa' });
            scrollToSection('catalogo');
          }}
        />

        <InstitutionalSection onGoToContact={() => scrollToSection('contato')} />

        <ContactCTA selectedSubject={contactSubject} />
      </main>

      <SiteFooter onNavigateSection={(sec) => scrollToSection(sec)} />

      <MobileFloatingNavigation
        activeSection={activeSection}
        favoriteCount={favoriteCount}
        isCompact={isScrollingDown}
        hidden={Boolean(selectedProperty)}
        onSelect={handleMobileNavSelect}
      />

      <FilterSheet
        open={filterSheetOpen}
        filters={filters}
        neighborhoods={neighborhoods}
        resultCount={filteredProperties.length}
        onChange={updateFilters}
        onClearAll={clearFilters}
        onClose={() => setFilterSheetOpen(false)}
        onApplyAndScroll={() => {
          setFilterSheetOpen(false);
          scrollToSection('catalogo');
        }}
      />

      <FavoritesSheet
        open={favoritesSheetOpen}
        favorites={favoriteProperties}
        onClose={() => setFavoritesSheetOpen(false)}
        onSelectProperty={openPropertyDetails}
        onRemoveFavorite={toggleFavorite}
        onExploreCatalog={() => scrollToSection('catalogo')}
      />

      <ContactSheet
        open={contactSheetOpen}
        onClose={() => setContactSheetOpen(false)}
        onOpenContactSection={() => scrollToSection('contato')}
      />

      <PropertyDetails
        property={selectedProperty}
        isFavorite={selectedProperty ? isFavorite(selectedProperty.id) : false}
        onToggleFavorite={toggleFavorite}
        onClose={closePropertyDetails}
        onScheduleVisit={(prop) => {
          setContactSubject(`${prop.shortTitle} (${prop.neighborhood})`);
          closePropertyDetails();
          window.setTimeout(() => scrollToSection('contato'), 120);
        }}
      />
    </MotionConfig>
  );
}

export default App;
