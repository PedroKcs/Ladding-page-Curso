<template>
  <button
    class="px-6 md:px-8 py-3 md:py-4 bg-primary-500 text-white font-semibold text-sm md:text-base rounded-lg hover:bg-primary-600 transition duration-300 hover:scale-105 shadow-lg"
    @click="handleClick"
    :aria-label="prompt"
  >
    {{ prompt }}
  </button>
</template>

<script setup lang="ts">
defineProps({
  prompt: {
    type: String,
    required: true,
  },
})

defineEmits(['click'])

const handleClick = () => {
  // Emitir evento de clique para o componente pai
  // Pode ser usado para navegação, scroll, ou outras ações
}
</script>
