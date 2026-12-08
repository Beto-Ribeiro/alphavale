# Decisões de Design, Pesquisa e Implementação — Alpha Vale Imobiliária

## 1. Pesquisa da Empresa e Separação entre Fatos e Hipóteses

### Fontes consultadas
- Registros públicos empresariais (Serasa Experian / CNPJOne) para verificação cadastral da razão social e localização em Taubaté, SP.
- Pesquisas abertas sobre presença digital da marca (site próprio, Instagram, Facebook, LinkedIn, portais imobiliários e registro público de CRECI).
- Levantamento de contexto urbano e bairros residenciais de Taubaté, SP (Jardim das Nações, Independência e Av. Itália, Vila Jaboticabeira, Morada dos Nobres, Jardim Paulista, Jardim Eulália, Vila São José, Quiririm).

### Fatos confirmados
- **Razão social:** Alpha Vale Imobiliária Ltda - ME (`Alpha Vale Imobiliária`).
- **Situação cadastral:** Ativa (abertura em 24/06/2024).
- **Atividade principal:** Corretagem na compra e venda e avaliação de imóveis (CNAE `68.21-8/01`).
- **Município:** Taubaté, SP (registro localizado no bairro Vila São José).

### Desambiguação realizada
Durante a pesquisa, foram descartadas referências que não pertencem à empresa alvo:
- Alphaville (loteamentos de outra marca/região);
- Alpha House Imobiliária (empresa distinta com atuação em Taubaté e Pindamonhangaba);
- Edifício Alpha (empreendimento imobiliário em Taubaté);
- Alphavale Construções e homônimos de outras cidades.

### Informações ainda não confirmadas (tratadas como placeholders transparentes)
- Logotipo oficial, paleta institucional e tipografia da marca.
- Número do CRECI-SP jurídico.
- WhatsApp comercial, telefone, e-mail e redes sociais oficiais.
- Endereço de atendimento ao público.
- Slogan, texto institucional, prêmios, tempo de atuação da equipe e depoimentos.
- Carteira real de imóveis, preços praticados e fotografias autorais.

### Privacidade e conformidade
- Dados pessoais de sócios ou informações cadastrais sensíveis não foram expostos na interface comercial.
- Não há cookies de rastreamento, pixels de terceiros ou coleta de dados em servidor.

---

## 2. Identidade Visual Provisória e Design Tokens

### Paleta de cores (WCAG 2.2 AA)
- **Tema claro (padrão na abertura):**
  - Fundo principal: `#F7F5F0` (calcário/marfim quente)
  - Superfície de cards: `#FFFFFF` e `#EFECE4`
  - Texto principal: `#181A18` (~16,2:1 sobre `#F7F5F0`)
  - Texto secundário: `#525752` (~6,8:1 sobre `#F7F5F0`)
  - Acento principal (CTAs e estrutura): `#1C1E1C` (grafite arquitetônico / ônix, >15:1 com `#F7F5F0`)
  - Acento quente (valores e destaques): `#8E4F2C` (bronze terracota, >5,5:1)
  - Acento botânico pontual (salvos e localização): `#2B5241` (Verde Mantiqueira usado com parcimônia)
- **Tema escuro (grafite mineral, sem neon):**
  - Fundo principal: `#111312`
  - Superfície de cards: `#191C1A` e `#222623`
  - Texto principal: `#F3F1EB` (~16,5:1)
  - Texto secundário: `#B6BCB5` (~9,6:1)
  - Acento principal: `#F0ECE3` (~14:1 com `#141614`)
  - Acento quente: `#D9A06C` (~7,8:1)
  - Acento botânico pontual: `#8BB8A2`

### Tipografia (Google Fonts, licença OFL)
- **Títulos editoriais:** `Vollkorn` (400, 500, 600).
- **Interface, filtros, descrições e valores:** `Plus Jakarta Sans` (400, 500, 600, 700) com `tabular-nums` para preços e metragens.

---

## 3. Análise dos Vídeos de Referência e Adaptações

1. **Preloader e Hero Section 3 (`Gravando_2026-12-08_143338.mp4`):**
   - Comportamento observado: empilhamento rápido de fotografias arquitetônicas com leve inclinação orgânica seguido de abertura e revelação do título por máscara, com faixa horizontal de amostras na base e alternância de tema claro/escuro.
   - Adaptação: `CinematicPreloader` dura ~2,1s, roda apenas uma vez por sessão (`sessionStorage`), inclui botão acessível "Pular abertura" e é ignorado automaticamente com `prefers-reduced-motion`.

2. **Liquid UI 2.0 (`Gravando_2026-12-08_143504.mp4`):**
   - Comportamento observado: barra superior desktop que condensa em cápsula flutuante ao rolar, com dropdown fluido e prévia fotográfica dinâmica.
   - Adaptação: aplicada apenas no desktop (`>= 840px`) em `SiteHeader.tsx`. No mobile (`< 840px`), o topo permanece mínimo e a navegação principal vai para a barra inferior flutuante.

3. **Carrossel giratório em destaque (`src/components/motion/Carousel.tsx`, Bencho MIT):**
   - Substituiu a implementação anterior de carrossel em `FeaturedCarousel.tsx`.
   - Utiliza o componente `Carousel` licenciado sob MIT (`bencho.dev/licence`), preservando os comentários originais, física de mola (`useSpring`) e movimento em anel contínuo com arraste, arremesso e inclinação tátil sob o ponteiro, mapeando os tokens do Bencho (`--bg`, `--font-ui`, `--ink-rgb`, `--shadow-rgb`, `--lift`, `--sway`) diretamente para os tokens da Alpha Vale em `src/styles/bencho.css`.

4. **Acordeão de imagens de casas (`src/components/motion/ImageAccordion.tsx`, inspirado no Bencho):**
   - Posicionado imediatamente após `"Bairros e jeitos de morar"` em `HouseGalleryAccordion.tsx`.
   - Exibe 6 residências clicáveis que expandem suavemente no hover/foco (desktop) ou toque (acordeão vertical no mobile).

5. **Liquid Arrow Button (`Gravando_2026-12-08_143940.mp4`):**
   - `LiquidArrowButton.tsx` aplica filtro SVG gooey escopado por `useId()` somente na camada de fundo, mantendo texto e seta vetorial nítidos, alvo mínimo de 48×48 px e desativação da deformação em `prefers-reduced-motion`.

6. **Flying Media Scroll (`Gravando_2026-12-08_144044.mp4`):**
   - `RegionExplorer.tsx` limita a altura sticky no desktop (`150vh`) para evitar bloqueio de rolagem e entrega grade direta de 2 colunas no mobile e em `prefers-reduced-motion`.

7. **Hero Mobile Editorial vs. Liquid Cursor Reveal Desktop:**
   - No desktop (`>= 840px`), `HeroReveal.tsx` mantém a revelação planta-para-foto por cursor/botão.
   - No mobile (`< 840px`), `HeroReveal` foi removido para evitar travamento e excesso de altura; foi substituído por um banner fotográfico imediato com título sobreposto e barra de pesquisa elevada na borda inferior (padrão Airbnb/Compass/Zillow).

---

## 4. Dependências Escolhidas

- `react` e `react-dom` (interface)
- `motion` (animações de interface, `layoutId`, `useScroll`, `MotionConfig reducedMotion="user"`)
- `lucide-react` (iconografia consistente e leve)
- `tailwindcss` + `@tailwindcss/vite` (estilização baseada nos design tokens em `src/styles/tokens.css`)

Não foram instalados GSAP, Lenis ou bibliotecas de UI duplicadas para manter o bundle enxuto.

---

## 5. Pontos Pendentes para Aprovação da Alpha Vale

Consulte `BRAND_INFO.pendingItems` em `src/data/brand.ts`:
1. Logotipo oficial e paleta definitiva da marca.
2. Número do CRECI-SP jurídico.
3. WhatsApp, telefone, e-mail e redes sociais oficiais.
4. Endereço de atendimento em Taubaté.
5. Textos institucionais aprovados.
6. Carteira real de imóveis (preços, descrições e fotos próprias).
