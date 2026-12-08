# Alpha Vale Imobiliária — Demonstração Frontend (Taubaté, SP)

Demonstração comercial 100% frontend construída sob medida para a **Alpha Vale Imobiliária** (Taubaté, SP), com abordagem mobile-first, catálogo em grade de duas colunas no celular, barra de navegação inferior flutuante, tema claro e escuro e microinterações adaptadas das referências visuais.

> **Importante:** Este projeto não possui backend, banco de dados ou envio real de formulários. Os imóveis, valores, fotografias ilustrativas e canais de atendimento exibidos na página são **dados demonstrativos** preparados para validação comercial com a imobiliária.

---

## Como executar localmente

```bash
npm install
npm run dev
```

Para gerar e testar a versão de produção:

```bash
npm run build
npm run preview
```

---

## Estrutura preparada para futuro backend

```text
src/
  components/
    layout/        # SiteHeader (desktop morphing + mobile mínimo) e SiteFooter
    motion/        # CinematicPreloader, HeroReveal, LiquidArrowButton, MotionSection
    navigation/    # MobileFloatingNavigation e ContactSheet
    property/      # PropertyCard, PropertyGrid, PropertyDetails, FavoritesSheet
    search/        # PropertySearch e FilterSheet
    ui/            # ResponsiveImage (srcSet + fallback) e ThemeToggle
  data/
    brand.ts       # Textos e marcadores de pendência comercial
    properties.ts  # 10 imóveis demonstrativos em Taubaté, SP
    regions.ts     # 6 regiões e perfis de moradia em Taubaté
  hooks/           # useTheme, useFavorites, useActiveSection, useScrollState, useModalAccessibility
  lib/             # propertyService.ts (filtros isolados) e formatters.ts
  sections/        # HeroSection, FeaturedCarousel, RegionExplorer, InstitutionalSection, ContactCTA
  styles/          # tokens.css (temas claro/escuro e safe areas) e global.css
  types/           # Tipagens TypeScript do catálogo
```

A camada `src/lib/propertyService.ts` isola busca, filtros combináveis e ordenação dos dados estáticos (`src/data/properties.ts`), permitindo substituir a origem local por chamadas de API ou CMS em uma etapa futura sem reescrever os componentes de interface.

---

## Documentação complementar

- [Decisões de design, pesquisa e análise dos vídeos](docs/design-decisions.md)
- [Referências mobile e ergonomia](docs/mobile-references.md)
