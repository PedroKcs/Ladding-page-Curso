<template>
  <div class="bg-gradient-to-br from-secondary-600/60 to-secondary-700/60 border border-primary-500/30 rounded-xl p-6 hover:border-primary-400/50 hover:shadow-xl hover:scale-105 transition-all duration-300 cursor-pointer">
    <!-- Icon -->
    <div class="w-14 h-14 rounded-lg bg-primary-500/20 flex items-center justify-center mb-4">
      <span class="text-3xl">{{ icon }}</span>
    </div>

    <!-- Title -->
    <h3 class="text-xl font-bold text-white mb-2">{{ title }}</h3>

    <!-- Description -->
    <p class="text-gray-300 text-sm leading-relaxed">{{ description }}</p>
  </div>
</template>

<script setup lang="ts">
defineProps({
  icon: {
    type: String,
    required: true,
  },
  title: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
})
</script>
