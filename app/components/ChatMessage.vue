<template>
  <div class="w-full bg-secondary-600/40 border border-primary-500/20 rounded-2xl overflow-hidden">
    <!-- Header -->
    <div class="flex items-center justify-between px-6 py-4 border-b border-primary-500/10 bg-secondary-600/60">
      <div class="flex items-center gap-3">
        <div class="w-8 h-8 rounded-lg bg-primary-500/30 flex items-center justify-center">
          <div class="w-4 h-4 bg-primary-400 rounded-sm"></div>
        </div>
        <span class="text-white font-semibold">{{ titulo }}</span>
      </div>
      <div class="flex items-center gap-2 text-xs text-gray-400">
        <span>Claude Sonnet 4.0</span>
        <span class="w-2 h-2 rounded-full bg-success-500"></span>
        <span>Autopilot</span>
      </div>
    </div>

    <!-- Input Area -->
    <div class="px-6 py-6">
      <div class="flex items-center gap-3 bg-secondary-700/50 border border-primary-500/10 rounded-xl px-4 py-4">
        <span class="text-gray-400 text-lg">#</span>
        <span class="text-gray-400 text-lg">🎯</span>
        <div class="flex-1 flex items-center">
          <span class="text-gray-100 text-base">{{ texto }}<span class="animate-blink text-primary-400 font-bold">|</span></span>
        </div>
        <span class="text-gray-400 text-lg">⚠️</span>
      </div>
    </div>

    <!-- Footer Info -->
    <div class="px-6 py-3 border-t border-primary-500/10 flex items-center justify-between text-xs text-gray-500">
      <div class="flex gap-4">
        <span>UTF-8</span>
        <span>LF</span>
        <span>0 vue</span>
      </div>
      <div class="flex gap-4">
        <span>📋 Report a bug / Suggest an idea</span>
        <span>Kiro Public Preview</span>
        <span>🚀 Autocomplete</span>
        <span>⚠️</span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps({
  titulo: {
    type: String,
    required: true,
  },
  texto: {
    type: String,
    required: true,
  },
})
</script>

<style scoped>
@keyframes blink {
  0%, 49% {
    opacity: 1;
  }
  50%, 100% {
    opacity: 0;
  }
}

.animate-blink {
  animation: blink 1s infinite;
}
</style>
