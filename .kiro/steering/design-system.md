# Design System - Método Componentização Extrema

## Paleta de Cores

### Cores Primárias
- **Roxo Principal:** `#6531C7` (primary-500)
- **Roxo Claro:** `#9f67ef` (primary-400)
- **Roxo Mais Claro:** `#cfb3f7` (primary-200)
- **Roxo Escuro:** `#5a2ab3` (primary-600)

### Cores Secundárias
- **Escuro Principal:** `#1E1B22` (secondary-500)
- **Escuro Claro:** `#afa7b7` (secondary-400)
- **Escuro Mais Claro:** `#d7d3db` (secondary-200)
- **Escuro Muito Escuro:** `#1b181f` (secondary-600)

### Cores Neutras
- **Branco:** `#ffffff`
- **Preto:** `#000000`
- **Cinza Claro:** `#f3f4f6` (gray-100)
- **Cinza Médio:** `#6b7280` (gray-500)
- **Cinza Escuro:** `#1f2937` (gray-800)

### Cores de Status
- **Sucesso:** `#22c55e` (green-500)
- **Aviso:** `#eab308` (yellow-500)
- **Erro:** `#ef4444` (red-500)
- **Info:** `#0ea5e9` (blue-500)

## Tipografia

### Tamanhos de Fonte
- **Título Principal (H1):** `text-3xl` (mobile) / `text-6xl` (desktop)
- **Título Secundário (H2):** `text-2xl` (mobile) / `text-4xl` (desktop)
- **Subtítulo (H3):** `text-xl` (mobile) / `text-2xl` (desktop)
- **Parágrafo:** `text-base` / `text-lg`
- **Pequeno:** `text-sm`

### Pesos de Fonte
- **Bold:** `font-bold` (700)
- **Semibold:** `font-semibold` (600)
- **Normal:** `font-normal` (400)

## Componentes

### Badge
- Fundo: `bg-primary-500/10`
- Borda: `border border-primary-400/50`
- Texto: `text-primary-300`
- Padding: `px-4 py-2`
- Border Radius: `rounded-full`

### VideoPlayer
- Borda: `border-4 md:border-8 border-primary-500/50`
- Fundo: `bg-secondary-900`
- Blur: `blur-2xl`
- Padding: `p-1 md:p-2`
- Border Radius: `rounded-2xl`

### Botões
- **Primário:** `bg-primary-500 text-white hover:bg-primary-600`
- **Secundário:** `bg-secondary-500 text-white hover:bg-secondary-600`
- **Outline:** `border-2 border-primary-500 text-primary-500 hover:bg-primary-50`

## Espaçamento

### Padding
- **Pequeno:** `p-2` (8px)
- **Médio:** `p-4` (16px)
- **Grande:** `p-6` (24px)
- **Muito Grande:** `p-8` (32px)

### Margin
- **Pequeno:** `m-2` (8px)
- **Médio:** `m-4` (16px)
- **Grande:** `m-6` (24px)
- **Muito Grande:** `m-8` (32px)

## Efeitos

### Gradientes
- **Hero Gradient:** `bg-gradient-to-br from-secondary-500 via-secondary-600 to-primary-500`
- **Text Gradient:** `bg-gradient-to-r from-primary-400 to-primary-300 bg-clip-text text-transparent`

### Glass Effect
- Fundo: `bg-white/7`
- Blur: `backdrop-blur-sm`
- Padding: `px-8 py-6`
- Border Radius: `rounded-lg`

### Sombras
- **Pequena:** `shadow-md`
- **Média:** `shadow-lg`
- **Grande:** `shadow-2xl`

## Responsividade

### Breakpoints
- **Mobile:** < 768px (padrão)
- **Tablet:** `md:` (768px+)
- **Desktop:** `lg:` (1024px+)
- **Large Desktop:** `xl:` (1280px+)

### Padrão Mobile-First
Sempre começar com estilos mobile e adicionar `md:`, `lg:`, `xl:` para telas maiores.

```vue
class="text-3xl md:text-6xl"  <!-- 3xl no mobile, 6xl no desktop -->
class="p-4 md:p-8"            <!-- p-4 no mobile, p-8 no desktop -->
```

## Animações

### Transições
- **Rápida:** `transition duration-200`
- **Normal:** `transition duration-300`
- **Lenta:** `transition duration-500`

### Hover Effects
- **Opacity:** `hover:opacity-80`
- **Scale:** `hover:scale-105`
- **Color:** `hover:bg-primary-600`

## Acessibilidade

- Usar cores com contraste suficiente
- Adicionar `aria-label` em elementos interativos
- Usar tags semânticas (h1, h2, button, etc)
- Garantir que o texto tenha tamanho legível
- Testar com leitores de tela
