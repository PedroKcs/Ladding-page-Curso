# Notas de Implementação - Landing Page Método Componentização Extrema

## Conversas e Decisões de Design

### Ícones dos Cards de Possibilidades
- **Decisão**: Usar ícones SVG compostos por formas geométricas simples em vez de emojis
- **Composição**: Formas minimalistas (quadrados, círculos, arcos) que representam cada tipo de app
- **Exemplo - Gestão**: 3 quadrados pequenos na parte superior + 1 arco no centro + 2 quadrados nas laterais
- **Efeito Visual**: Brilho/glow ao redor dos ícones usando `box-shadow` com a cor roxo primária
- **Benefício**: Design mais profissional e consistente com a identidade visual

### Estrutura de Cores
- **Primária**: Roxo `#6531C7` (primary-500)
- **Secundária**: Cinza escuro `#1E1B22` (secondary-500)
- **Destaque**: Roxo claro `#9f67ef` (primary-400)
- **Uso em Cards**: Fundo com gradiente roxo/cinza + brilho roxo nos ícones

### Componentes Criados

#### AppTypeCard
- Props: `icon`, `title`, `description`, `tags`
- Features:
  - Gradiente de fundo (roxo/cinza)
  - Hover effects (escala, sombra, borda)
  - Tags/badges com cor roxo
  - Ícone com fundo roxo semi-transparente

#### PossibilitiesSection
- Grid responsivo (1, 2 ou 3 colunas)
- 9 tipos de aplicativos listados
- Animações em cascata com Intersection Observer
- Cada card com tags relevantes

### Animações
- Intersection Observer para disparar animações ao passar pela seção
- Efeito cascata com delays progressivos
- Transições suaves (0.8s ease-in-out)
- Slide in (down, up, left, right)

### Padrões Implementados
1. **Botões de Ação**: Sempre no final das seções principais
2. **Bordas Superiores**: Borda sutil roxo entre seções para contraste
3. **Gradientes**: Roxo como cor primária em fundos
4. **Responsividade**: Mobile-first com breakpoints md, lg
5. **Acessibilidade**: aria-labels, tags semânticas, contraste adequado

### Próximos Passos
- [ ] Criar ícones SVG geométricos para cada tipo de app
- [ ] Adicionar efeito de brilho (glow) nos ícones
- [ ] Implementar mais seções (FAQ, Pricing, Testimonials)
- [ ] Otimizar performance de animações
