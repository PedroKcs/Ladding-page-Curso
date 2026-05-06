<template>
  <div class="w-full bg-secondary-600/40 border border-primary-500/20 rounded-2xl overflow-hidden flex flex-col h-auto">
    <!-- Header -->
    <div class="flex items-center justify-between px-6 py-4 border-b border-primary-500/10 bg-secondary-600/60">
      <div class="flex items-center gap-3">
        <div class="w-8 h-8 rounded-lg bg-primary-500/30 flex items-center justify-center">
          <div class="w-4 h-4 bg-primary-400 rounded-sm"></div>
        </div>
        <span class="text-white font-semibold">Vibe Coding</span>
      </div>
      <div class="flex items-center gap-2 text-xs text-gray-400">
        <span>Claude Sonnet 4.0</span>
        <span class="w-2 h-2 rounded-full bg-success-500"></span>
        <span>Autopilot</span>
      </div>
    </div>

    <!-- Messages Area -->
    <div class="px-6 py-6 space-y-6">
      <!-- User Message 1 -->
      <div class="flex justify-end">
        <div class="max-w-md bg-primary-500/20 border border-primary-500/30 rounded-xl px-4 py-3">
          <div class="flex items-center gap-2 mb-2">
            <span class="text-gray-400 text-sm">#</span>
            <span class="text-gray-400 text-sm">🎯</span>
          </div>
          <p class="text-gray-100 text-sm">Crie um aplicativo completo de gestão...</p>
        </div>
      </div>

      <!-- AI Response 1 -->
      <div class="flex justify-start">
        <div class="max-w-md">
          <div class="flex items-center gap-2 mb-2">
            <div class="w-4 h-4 rounded bg-primary-500/30"></div>
            <span class="text-primary-300 text-xs font-semibold">IA</span>
          </div>
          <div class="bg-secondary-700/50 border border-primary-500/10 rounded-xl px-4 py-3 text-gray-300 text-xs font-mono space-y-1">
            <div><span class="text-primary-400">import</span> <span class="text-gray-300">{</span> <span class="text-gray-300">createApp</span> <span class="text-gray-300">}</span> <span class="text-success-500">from</span> <span class="text-success-500">'vue'</span></div>
            <div><span class="text-primary-400">const</span> <span class="text-gray-300">app =</span> <span class="text-primary-400">createApp</span><span class="text-gray-300">()</span></div>
            <div><span class="text-gray-500">// Configurando aplicativo...</span></div>
          </div>
        </div>
      </div>

      <!-- Generating Response -->
      <div class="flex justify-start">
        <div class="flex items-center gap-2">
          <div class="flex gap-1">
            <div class="w-2 h-2 rounded-full bg-primary-400 animate-pulse"></div>
            <div class="w-2 h-2 rounded-full bg-primary-400 animate-pulse" style="animation-delay: 0.1s"></div>
            <div class="w-2 h-2 rounded-full bg-primary-400 animate-pulse" style="animation-delay: 0.2s"></div>
          </div>
          <span class="text-gray-400 text-xs">Gerando resposta...</span>
        </div>
      </div>

      <!-- User Message 2 -->
      <div class="flex justify-end">
        <div class="max-w-md bg-primary-500/20 border border-primary-500/30 rounded-xl px-4 py-3">
          <div class="flex items-center gap-2 mb-2">
            <span class="text-gray-400 text-sm">#</span>
            <span class="text-gray-400 text-sm">🎯</span>
          </div>
          <p class="text-gray-100 text-sm">Crie um aplicativo completo de gestão<span class="animate-blink text-primary-400">|</span></p>
        </div>
      </div>
    </div>

    <!-- Input Area -->
    <div class="px-6 py-4 border-t border-primary-500/10 bg-secondary-600/60">
      <div class="flex items-center gap-3 bg-secondary-700/50 border border-primary-500/10 rounded-lg px-3 py-2">
        <span class="text-gray-400 text-sm">#</span>
        <span class="text-gray-400 text-sm">🎯</span>
        <div class="flex-1 flex items-center">
          <span class="text-gray-100 text-sm">{{ inputText }}<span class="animate-blink text-primary-400">|</span></span>
        </div>
        <span class="text-gray-400 text-sm">⚠️</span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps({
  inputText: {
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
