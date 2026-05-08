<template>
  <div class="w-full bg-gradient-to-br from-primary-500/40 via-primary-600/30 to-secondary-800/80 border border-primary-500/40 rounded-2xl overflow-hidden shadow-2xl">
    <!-- Main Content: Sidebar + Code -->
    <div class="grid grid-cols-5 h-96">
      <!-- Left Sidebar - File Tree -->
      <div class="col-span-2 bg-secondary-700/50 border-r border-primary-500/20 p-4 overflow-y-auto">
        <div class="space-y-2 font-mono text-sm">
          <!-- components folder -->
          <div class="flex items-center gap-2 text-gray-300 hover:text-white cursor-pointer">
            <span>📂</span>
            <span>components</span>
            <span class="ml-auto text-xs">▼</span>
          </div>

          <!-- BaseButton.vue -->
          <div class="ml-4 flex items-center gap-2 text-primary-300 hover:text-primary-200 cursor-pointer py-1">
            <span>📄</span>
            <span>BaseButton.vue</span>
          </div>

          <!-- BaseInput.vue -->
          <div class="ml-4 flex items-center gap-2 text-primary-300 hover:text-primary-200 cursor-pointer py-1">
            <span>📄</span>
            <span>BaseInput.vue</span>
          </div>

          <!-- composables folder -->
          <div class="flex items-center gap-2 text-gray-300 hover:text-white cursor-pointer mt-3">
            <span>📂</span>
            <span>composables</span>
            <span class="ml-auto text-xs">▼</span>
          </div>

          <!-- UseCustomer.ts -->
          <div class="ml-4 flex items-center gap-2 text-info-400 hover:text-info-300 cursor-pointer py-1">
            <span class="text-info-500 font-bold text-xs">TS</span>
            <span>UseCustomer.ts</span>
          </div>

          <!-- pages folder -->
          <div class="flex items-center gap-2 text-gray-300 hover:text-white cursor-pointer mt-3">
            <span>📂</span>
            <span>pages</span>
            <span class="ml-auto text-xs">▼</span>
          </div>

          <!-- index.vue -->
          <div class="ml-4 flex items-center gap-2 text-primary-300 hover:text-primary-200 cursor-pointer py-1">
            <span>📄</span>
            <span>index.vue</span>
          </div>
        </div>
      </div>

      <!-- Right Side - Code Editor -->
      <div class="col-span-3 bg-secondary-800/50 p-6 overflow-y-auto">
        <div class="font-mono text-sm space-y-2 leading-relaxed">
          <!-- File name -->
          <div class="flex items-center gap-2 mb-6">
            <span>📄</span>
            <span class="text-primary-300">index.vue</span>
          </div>

          <!-- Code -->
          <div><span class="text-gray-400">&lt;script setup&gt;</span></div>
          <div class="ml-4"><span class="text-primary-400">const</span> <span class="text-info-300">funcaoPrincipal</span></div>
          <div class="ml-8"><span class="text-warning-400">UseCustomer</span></div>
          <div class="ml-4"><span class="text-primary-400">const</span> <span class="text-info-300">handleClick</span></div>
          <div class="ml-8"><span class="text-info-300">funcaoPrincipal</span></div>
          <div class="h-2"></div>
          <div><span class="text-gray-400">&lt;/script&gt;</span></div>
          <div><span class="text-gray-400">&lt;template&gt;</span></div>
          <div class="ml-4"><span class="text-gray-400">&lt;</span><span class="text-success-400">div</span><span class="text-gray-400">&gt;</span></div>
          <div class="ml-8"><span class="text-gray-400">&lt;</span><span class="text-error-400">BaseInput</span></div>
          <div class="ml-8"><span class="text-info-400">placeholder</span> <span class="text-primary-300">"Digite algo..."</span> <span class="text-gray-400">/&gt;</span></div>
          <div class="ml-8"><span class="text-gray-400">&lt;</span><span class="text-error-400">BaseButton</span></div>
          <div class="ml-8"><span class="text-info-400">@click</span> <span class="text-primary-300">"handleClick"</span><span class="text-gray-400">&gt;</span></div>
          <div class="h-2"></div>
          <div class="ml-8"><span class="text-gray-400">&lt;/</span><span class="text-error-400">BaseButton</span><span class="text-gray-400">&gt;</span></div>
          <div class="ml-4"><span class="text-gray-400">&lt;/</span><span class="text-success-400">div</span><span class="text-gray-400">&gt;</span></div>
          <div><span class="text-gray-400">&lt;/template&gt;</span></div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
// Componente que representa uma estrutura de pastas organizada com preview de código
</script>
