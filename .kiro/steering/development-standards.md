# Padrões de Desenvolvimento - Método Componentização Extrema

## Estrutura de Arquivos

```
projeto/
├── .kiro/
│   └── steering/
│       ├── project-guidelines.md
│       ├── design-system.md
│       ├── development-standards.md
│       └── content-guidelines.md
├── app/
│   ├── components/
│   │   ├── Badge.vue
│   │   ├── VideoPlayer.vue
│   │   └── sections/
│   │       ├── HeroSection.vue
│   │       └── FeaturesSection.vue
│   ├── pages/
│   │   └── index.vue
│   ├── layouts/
│   ├── plugins/
│   └── app.vue
├── assets/
│   └── css/
│       └── tailwind.css
├── public/
├── nuxt.config.ts
├── tailwind.config.js
├── tsconfig.json
└── package.json
```

## Padrões de Código

### Componentes Vue

#### Template
```vue
<template>
  <div class="container">
    <!-- Conteúdo semântico -->
  </div>
</template>
```

#### Script Setup
```vue
<script setup lang="ts">
// 1. Imports de componentes
import Badge from '~/components/Badge.vue'

// 2. Imports de bibliotecas
import { computed } from 'vue'

// 3. Props
defineProps({
  titulo: {
    type: String,
    required: true,
  },
  descricao: {
    type: String,
    required: false,
    default: '',
  },
})

// 4. Emits
defineEmits(['clique', 'fechar'])

// 5. Lógica
const handleClick = () => {
  // lógica aqui
}
</script>
```

### Props

Sempre definir com tipos explícitos:

```ts
defineProps({
  // String
  titulo: {
    type: String,
    required: true,
  },
  
  // Number
  quantidade: {
    type: Number,
    required: false,
    default: 0,
  },
  
  // Boolean
  ativo: {
    type: Boolean,
    required: false,
    default: false,
  },
  
  // Array
  items: {
    type: Array as PropType<string[]>,
    required: false,
    default: () => [],
  },
  
  // Object
  config: {
    type: Object as PropType<{ chave: string }>,
    required: false,
    default: () => ({}),
  },
})
```

### Emits

```ts
defineEmits<{
  clique: [id: string]
  fechar: []
}>()
```

## Convenções de Nomenclatura

### Arquivos e Pastas
- **Componentes:** `PascalCase.vue` (ex: `Badge.vue`, `HeroSection.vue`)
- **Pastas:** `kebab-case` (ex: `components/sections/`)
- **Páginas:** `kebab-case.vue` (ex: `index.vue`, `about.vue`)

### Variáveis e Funções
- **Variáveis:** `camelCase` (ex: `userName`, `isActive`)
- **Funções:** `camelCase` (ex: `handleClick`, `fetchData`)
- **Constantes:** `UPPER_SNAKE_CASE` (ex: `MAX_ITEMS`, `API_URL`)

### Classes CSS
- **Classes:** `kebab-case` (ex: `glass-effect`, `hero-gradient`)
- **IDs:** `kebab-case` (ex: `main-header`, `hero-section`)

### Props e Emits
- **Props:** `camelCase` (ex: `videoId`, `isLoading`)
- **Eventos:** `camelCase` (ex: `@click`, `@update:modelValue`)

## Boas Práticas

### 1. Componentes Pequenos
- Máximo 200 linhas por componente
- Uma responsabilidade por componente
- Se passar de 200 linhas, dividir em componentes menores

### 2. Reutilização
- Criar componentes genéricos e reutilizáveis
- Usar props para customização
- Evitar lógica específica em componentes genéricos

### 3. Performance
- Lazy load componentes quando possível
- Usar `v-show` para elementos que aparecem/desaparecem frequentemente
- Usar `v-if` para elementos que raramente aparecem

### 4. Acessibilidade
- Usar tags semânticas (h1, h2, button, etc)
- Adicionar `aria-label` em elementos interativos
- Garantir contraste de cores adequado
- Testar com teclado

### 5. Responsividade
- Mobile-first sempre
- Testar em diferentes tamanhos de tela
- Usar breakpoints Tailwind (md, lg, xl)

### 6. TypeScript
- Sempre usar tipos explícitos
- Usar `PropType` para tipos complexos
- Usar interfaces para objetos complexos

```ts
import type { PropType } from 'vue'

interface Usuario {
  id: string
  nome: string
  email: string
}

defineProps({
  usuario: {
    type: Object as PropType<Usuario>,
    required: true,
  },
})
```

## Commits

### Formato de Mensagem
```
tipo(escopo): descrição

Exemplo:
feat(hero): adicionar componente Badge
fix(video-player): corrigir borda no mobile
docs(steering): atualizar guidelines
```

### Tipos de Commit
- `feat:` Nova funcionalidade
- `fix:` Correção de bug
- `docs:` Documentação
- `style:` Formatação (sem mudança de lógica)
- `refactor:` Refatoração de código
- `perf:` Melhoria de performance
- `test:` Testes

## Testes

### Estrutura
```
app/
├── components/
│   ├── Badge.vue
│   └── Badge.spec.ts
└── pages/
    ├── index.vue
    └── index.spec.ts
```

### Exemplo de Teste
```ts
import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import Badge from '~/components/Badge.vue'

describe('Badge', () => {
  it('renderiza o texto corretamente', () => {
    const wrapper = mount(Badge, {
      props: {
        texto: 'Teste',
      },
    })
    expect(wrapper.text()).toContain('Teste')
  })
})
```

## Linting e Formatação

### ESLint
- Usar `@nuxtjs/eslint-config`
- Executar antes de commit

### Prettier
- Usar configuração padrão
- Executar antes de commit

### Comando
```bash
npm run lint
npm run format
```

## Debugging

### Console
```ts
// ✅ Bom
console.log('Debug:', { usuario, dados })

// ❌ Ruim
console.log(usuario)
console.log(dados)
```

### Vue DevTools
- Usar para inspecionar componentes
- Verificar props e estado
- Testar emits

## Performance

### Otimizações
- Lazy load componentes
- Code splitting automático do Nuxt
- Usar `computed` para valores derivados
- Evitar watchers desnecessários

### Monitoramento
- Usar Lighthouse
- Testar Core Web Vitals
- Monitorar bundle size
