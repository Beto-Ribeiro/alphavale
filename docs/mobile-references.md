# Pesquisa e Decisões de UX Mobile — Alpha Vale Imobiliária

## 1. Disponibilidade de Ferramentas e Fontes Consultadas

- **Mobbin MCP:** durante a etapa de pesquisa, a ferramenta retornou exigência de plano pago (`Mobbin MCP requires a paid plan`). Conforme as regras do projeto, nenhuma restrição foi contornada.
- **Fontes públicas consultadas:** padrões públicos documentados de produtos de busca imobiliária e hospedagem (Airbnb, QuintoAndar, Zillow), além das diretrizes Apple Human Interface Guidelines, Material Design 3 e WCAG 2.2.

---

## 2. Padrões Analisados e Adaptações

### Navegação inferior flutuante em cápsula (`MobileFloatingNavigation`)
- **Inspiração conceitual:** ergonomia de barra inferior flutuante em cápsula (referência visual anexada), adaptada integralmente para busca de imóveis da Alpha Vale.
- **Problema de UX resolvido:** concentra os 5 destinos principais na zona natural do polegar em smartphones (`320px` a `430px`), eliminando menu hambúrguer redundante no topo.
- **Decisões aplicadas:**
  - 5 itens equilibrados: `Início`, `Buscar`, `Imóveis`, `Salvos` (favoritos locais) e `Contato`.
  - Alvos mínimos de toque `>= 46 × 46 px` e espaçamento inferior calculado com `env(safe-area-inset-bottom)`.
  - Indicador ativo multi-sinal: pílula de fundo deslizante (`layoutId`), mudança de peso/preenchimento do ícone, texto destacado e `aria-current="page"`.
  - Notificações vermelhas de redes sociais foram substituídas por indicador discreto em grafite e bronze terracota.
  - Compactação sutil ao rolar rapidamente para baixo (oculta apenas o texto visual mantendo o rótulo acessível em `sr-only`), retornando ao rolar para cima.
  - Desaparece no modo detalhe do imóvel (`PropertyDetails`), cedendo lugar à barra contextual fixa de conversão ("Valor + Solicitar visita").

### Hero Mobile Editorial com Busca Sobreposta (Airbnb / Compass / Zillow)
- **Motivo da revisão:** a interação de planta-para-foto por cursor (`HeroReveal`) gerava peso visual e empurrava a fotografia para baixo na dobra inicial de smartphones.
- **Solução adotada:** no mobile (`< 840px`), o hero exibe fotografia arquitetônica imediata acima da dobra com vinheta para legibilidade do título em `Vollkorn`, e a caixa de busca (`PropertySearch`) sobrepõe suavemente a borda inferior da imagem dentro da zona confortável do polegar. O `HeroReveal` foi mantido exclusivamente no desktop (`>= 840px`).

### Busca progressiva e filtros em Bottom Sheet (`PropertySearch` + `FilterSheet`)
- **Referências:** padrão de entrada limpa com filtro rápido (Airbnb / QuintoAndar).
- **Comportamento mobile:** campo único destacado + seletor rápido `Todos / Comprar / Alugar` + chips horizontais por tipo; filtros completos abrem em `FilterSheet` com alça superior, foco preso (`useFocusTrap`), fechamento por `Escape`, botão fechar ou toque fora, e rodapé fixo com `"Limpar"` e `"Mostrar X imóveis"`.

### Grade obrigatória de duas colunas (`PropertyGrid` + `PropertyCard`)
- **Decisão:** mantida a grade de 2 colunas em toda a faixa mobile (a partir de `320px`), ajustando espaçamento (`gap-2.5` abaixo de `375px`) e hierarquia curta (`shortTitle` em até 2 linhas, bairro, valor tabular e resumo compacto de quartos/área) para preservar leitura confortável sem overflow horizontal.

### Preservação de contexto e favoritos locais
- Abrir detalhes sincroniza `#imovel/<slug>` sem recarregar a página nem perder os filtros ou a posição de rolagem da listagem ao voltar.
- Favoritos ficam salvos em `localStorage` (`alphavale_favorites_v1`) sem exigir login.

---

## 3. O que foi Descartado

- **Menu hambúrguer no topo mobile:** descartado para não duplicar a navegação inferior.
- **Notificações vermelhas estilo rede social:** substituídas por indicador discreto em Verde Mantiqueira.
- **Scroll hijacking ou pinning pesado no mobile:** `RegionExplorer` exibe grade direta de 2 colunas no celular.
- **Ações dependentes de hover:** toda interação com máscara no hero, carrossel e dropdowns possui alternativa direta por toque/clique e teclado.

---

## 4. Diferenças entre Mobile, Tablet e Desktop

| Aspecto | Mobile (`< 840px`) | Tablet (`640px – 839px`) | Desktop (`>= 840px`) |
| --- | --- | --- | --- |
| Navegação principal | Barra inferior flutuante em cápsula (5 itens) | Barra inferior flutuante centrada (`max-w-[430px]`) | Cabeçalho superior que condensa em cápsula ao rolar + dropdowns com prévia |
| Catálogo | 2 colunas obrigatórias | 2 a 3 colunas (`md:grid-cols-3`) | 3 a 4 colunas (`xl:grid-cols-4`) |
| Carrossel em destaque | Anel giratório Bencho com escala responsiva + ficha do imóvel abaixo | Anel giratório Bencho + ficha abaixo | Anel giratório Bencho em escala ampliada + arraste/teclado |
| Galeria de casas | Acordeão vertical por toque (`ImageAccordion`) | Faixa horizontal expansível | Faixa horizontal expansível no hover/foco/clique |
| Seção de regiões | Grade tátil de 2 colunas | Grade de 3 colunas | Flying Media Scroll curto (`150vh`) |
| Detalhes do imóvel | Tela cheia com barra fixa inferior de visita | Tela cheia / modal amplo | Modal centralizado com botão direto |
