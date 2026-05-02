<template>
  <div class="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary-400/50 bg-primary-500/10 backdrop-blur-sm">
    <span class="w-2 h-2 rounded-full bg-primary-400"></span>
    <span class="text-sm font-semibold text-primary-300">{{ texto }}</span>
  </div>
</template>

<script setup lang="ts">
defineProps({
  texto: {
    type: String,
    required: true,
  },
})
</script>
