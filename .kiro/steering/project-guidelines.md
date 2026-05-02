# Método Componentização Extrema - Landing Page

## Visão Geral do Projeto

Este é um projeto de landing page para vender o curso **Método Componentização Extrema**, que ensina a criar aplicativos e sites com Inteligência Artificial de forma rápida e escalável.

**Stack Tecnológico:**
- Nuxt 4
- Tailwind CSS
- Vue 3 (Composition API)
- TypeScript

## Padrão de Cores

### Cores Semânticas
- **Primária (Roxo):** `#6531C7` - Cor principal do projeto
- **Secundária (Escuro):** `#1E1B22` - Cor secundária/background
- **Branco:** `#ffffff` - Texto claro
- **Preto:** `#000000` - Texto escuro

### Uso de Cores
- Gradientes: `from-secondary-500 via-secondary-600 to-primary-500`
- Destaques: `from-primary-400 to-primary-300`
- Bordas: `border-primary-500`

## Padrões de Desenvolvimento

### 1. Importações Explícitas
**OBRIGATÓRIO:** Todos os componentes devem ser importados explicitamente no `<script setup>`.

✅ **Correto:**
```vue
<script setup lang="ts">
import Badge from '~/components/Badge.vue'
import VideoPlayer from '~/components/VideoPlayer.vue'
</script>
```

❌ **Incorreto:**
```vue
<!-- Não usar auto-import implícito -->
<script setup lang="ts">
// Deixar vazio e contar com auto-import
</script>
```

### 2. Estrutura de Componentes

#### Componentes Reutilizáveis
- Localização: `app/components/`
- Exemplos: `Badge.vue`, `VideoPlayer.vue`
- Devem ser pequenos e focados em uma única responsabilidade

#### Componentes de Seção
- Localização: `app/components/sections/`
- Exemplos: `HeroSection.vue`, `FeaturesSection.vue`
- Podem conter múltiplos componentes reutilizáveis

#### Páginas
- Localização: `app/pages/`
- Exemplo: `index.vue`
- Importam seções e componentes

### 3. Nomenclatura

- **Componentes:** PascalCase (ex: `Badge.vue`, `VideoPlayer.vue`, `HeroSection.vue`)
- **Pastas:** kebab-case (ex: `components/sections/`)
- **Props:** camelCase (ex: `videoId`, `texto`)
- **Classes CSS:** kebab-case (ex: `glass-effect`, `hero-gradient`)

### 4. Padrão de Componentes Vue

Todos os componentes devem seguir este padrão:

```vue
<template>
  <!-- Template aqui -->
</template>

<script setup lang="ts">
// Imports explícitos
import ComponenteFilho from '~/components/ComponenteFilho.vue'

// Props com tipos
defineProps({
  propriedade: {
    type: String,
    required: true,
  },
})

// Emits se necessário
defineEmits(['evento'])
</script>
```

### 5. Tailwind CSS

#### Classes Customizadas
Usar classes customizadas definidas em `tailwind.config.js`:
- `.glass-effect` - Fundo semi-transparente com blur
- `.hero-gradient` - Gradiente da seção hero

#### Responsividade
Usar prefixos Tailwind para mobile-first:
```vue
class="text-3xl md:text-6xl"  <!-- 3xl no mobile, 6xl no desktop -->
class="border-4 md:border-8"  <!-- 4px no mobile, 8px no desktop -->
```

### 6. Estrutura de Pastas

```
app/
├── components/
│   ├── Badge.vue
│   ├── VideoPlayer.vue
│   └── sections/
│       └── HeroSection.vue
├── pages/
│   └── index.vue
├── layouts/
├── plugins/
└── app.vue

assets/
└── css/
    └── tailwind.css

tailwind.config.js
nuxt.config.ts
```

## Convenções de Código

### TypeScript
- Sempre usar tipos explícitos em props
- Usar `lang="ts"` em `<script setup>`

### Componentes
- Manter componentes pequenos e focados
- Máximo de 200 linhas por componente
- Se passar disso, dividir em componentes menores

### Props
- Sempre definir `required: true` ou `required: false`
- Sempre definir `type`
- Adicionar comentários para props complexas

## Boas Práticas

1. **Componentização Extrema:** Quebrar tudo em componentes pequenos e reutilizáveis
2. **Imports Explícitos:** Nunca contar com auto-import
3. **Padrões Nuxt/Vue:** Seguir as convenções oficiais
4. **Responsividade:** Sempre pensar mobile-first
5. **Acessibilidade:** Usar tags semânticas (h1, h2, button, etc)
6. **Performance:** Lazy load componentes quando possível

## Recursos

- [Documentação Nuxt 4](https://nuxt.com)
- [Documentação Vue 3](https://vuejs.org)
- [Documentação Tailwind CSS](https://tailwindcss.com)
