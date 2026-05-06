<template>
  <div class="w-full bg-secondary-700/50 border border-error-500/30 rounded-xl overflow-hidden">
    <!-- File Header -->
    <div class="flex items-center gap-2 px-4 py-3 bg-secondary-600/60 border-b border-error-500/20">
      <span class="text-error-500">⚠️</span>
      <span class="text-gray-300 text-sm font-mono">Dashboard.vue</span>
      <span class="ml-auto text-error-500 text-xs">3 errors</span>
    </div>

    <!-- Code Content -->
    <div class="px-4 py-4 font-mono text-xs space-y-2 max-h-96 overflow-y-auto">
      <!-- Line 1 -->
      <div class="flex gap-3">
        <span class="text-gray-600 w-6 text-right">1</span>
        <div class="flex-1">
          <span class="text-primary-400">&lt;template&gt;</span>
        </div>
      </div>

      <!-- Line 2 -->
      <div class="flex gap-3">
        <span class="text-gray-600 w-6 text-right">2</span>
        <div class="flex-1">
          <span class="text-gray-400">&nbsp;&nbsp;&lt;div class=</span><span class="text-success-500">"container"</span><span class="text-gray-400">&gt;</span>
        </div>
      </div>

      <!-- Line 3 - Error -->
      <div class="flex gap-3 bg-error-500/10 border-l-2 border-error-500">
        <span class="text-error-500 w-6 text-right">3</span>
        <div class="flex-1">
          <span class="text-gray-400">&nbsp;&nbsp;&nbsp;&nbsp;&lt;h1&gt;{{ title }}</span>
          <span class="text-error-500 font-bold">❌</span>
          <span class="text-gray-500 text-xs ml-2">Missing closing brace</span>
        </div>
      </div>

      <!-- Line 4 -->
      <div class="flex gap-3">
        <span class="text-gray-600 w-6 text-right">4</span>
        <div class="flex-1">
          <span class="text-gray-400">&nbsp;&nbsp;&nbsp;&nbsp;&lt;/h1&gt;</span>
        </div>
      </div>

      <!-- Line 5 -->
      <div class="flex gap-3">
        <span class="text-gray-600 w-6 text-right">5</span>
        <div class="flex-1">
          <span class="text-gray-400">&nbsp;&nbsp;&nbsp;&nbsp;&lt;p&gt;{{ description }}&lt;/p&gt;</span>
        </div>
      </div>

      <!-- Line 6 - Error -->
      <div class="flex gap-3 bg-error-500/10 border-l-2 border-error-500">
        <span class="text-error-500 w-6 text-right">6</span>
        <div class="flex-1">
          <span class="text-gray-400">&nbsp;&nbsp;&nbsp;&nbsp;&lt;button @click=</span><span class="text-success-500">"handleClick"</span><span class="text-gray-400">&gt;</span>
          <span class="text-error-500 font-bold">❌</span>
          <span class="text-gray-500 text-xs ml-2">Undefined method</span>
        </div>
      </div>

      <!-- Line 7 -->
      <div class="flex gap-3">
        <span class="text-gray-600 w-6 text-right">7</span>
        <div class="flex-1">
          <span class="text-gray-400">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Clique aqui</span>
        </div>
      </div>

      <!-- Line 8 -->
      <div class="flex gap-3">
        <span class="text-gray-600 w-6 text-right">8</span>
        <div class="flex-1">
          <span class="text-gray-400">&nbsp;&nbsp;&nbsp;&nbsp;&lt;/button&gt;</span>
        </div>
      </div>

      <!-- Line 9 -->
      <div class="flex gap-3">
        <span class="text-gray-600 w-6 text-right">9</span>
        <div class="flex-1">
          <span class="text-gray-400">&nbsp;&nbsp;&lt;/div&gt;</span>
        </div>
      </div>

      <!-- Line 10 -->
      <div class="flex gap-3">
        <span class="text-gray-600 w-6 text-right">10</span>
        <div class="flex-1">
          <span class="text-primary-400">&lt;/template&gt;</span>
        </div>
      </div>

      <!-- Line 11 -->
      <div class="flex gap-3">
        <span class="text-gray-600 w-6 text-right">11</span>
        <div class="flex-1"></div>
      </div>

      <!-- Line 12 -->
      <div class="flex gap-3">
        <span class="text-gray-600 w-6 text-right">12</span>
        <div class="flex-1">
          <span class="text-primary-400">&lt;script setup lang=</span><span class="text-success-500">"ts"</span><span class="text-primary-400">&gt;</span>
        </div>
      </div>

      <!-- Line 13 - Error -->
      <div class="flex gap-3 bg-error-500/10 border-l-2 border-error-500">
        <span class="text-error-500 w-6 text-right">13</span>
        <div class="flex-1">
          <span class="text-primary-400">import</span> <span class="text-gray-300">{</span> <span class="text-gray-300">ref</span> <span class="text-gray-300">}</span> <span class="text-primary-400">from</span> <span class="text-success-500">'vue'</span>
          <span class="text-error-500 font-bold">❌</span>
          <span class="text-gray-500 text-xs ml-2">Unused import</span>
        </div>
      </div>

      <!-- Line 14 -->
      <div class="flex gap-3">
        <span class="text-gray-600 w-6 text-right">14</span>
        <div class="flex-1"></div>
      </div>

      <!-- Line 15 -->
      <div class="flex gap-3">
        <span class="text-gray-600 w-6 text-right">15</span>
        <div class="flex-1">
          <span class="text-primary-400">const</span> <span class="text-gray-300">title =</span> <span class="text-success-500">'Dashboard'</span>
        </div>
      </div>

      <!-- Line 16 -->
      <div class="flex gap-3">
        <span class="text-gray-600 w-6 text-right">16</span>
        <div class="flex-1">
          <span class="text-primary-400">const</span> <span class="text-gray-300">description =</span> <span class="text-success-500">'Descrição'</span>
        </div>
      </div>

      <!-- Line 17 -->
      <div class="flex gap-3">
        <span class="text-gray-600 w-6 text-right">17</span>
        <div class="flex-1"></div>
      </div>

      <!-- Line 18 -->
      <div class="flex gap-3">
        <span class="text-gray-600 w-6 text-right">18</span>
        <div class="flex-1">
          <span class="text-primary-400">&lt;/script&gt;</span>
        </div>
      </div>

      <!-- Line 19 -->
      <div class="flex gap-3">
        <span class="text-gray-600 w-6 text-right">19</span>
        <div class="flex-1"></div>
      </div>

      <!-- Line 20 -->
      <div class="flex gap-3">
        <span class="text-gray-600 w-6 text-right">20</span>
        <div class="flex-1">
          <span class="text-primary-400">&lt;style scoped&gt;</span>
        </div>
      </div>

      <!-- Line 21 -->
      <div class="flex gap-3">
        <span class="text-gray-600 w-6 text-right">21</span>
        <div class="flex-1">
          <span class="text-gray-400">.container {</span>
        </div>
      </div>

      <!-- Line 22 -->
      <div class="flex gap-3">
        <span class="text-gray-600 w-6 text-right">22</span>
        <div class="flex-1">
          <span class="text-gray-400">&nbsp;&nbsp;padding: 20px</span>
        </div>
      </div>

      <!-- Line 23 -->
      <div class="flex gap-3">
        <span class="text-gray-600 w-6 text-right">23</span>
        <div class="flex-1">
          <span class="text-gray-400">}</span>
        </div>
      </div>

      <!-- Line 24 -->
      <div class="flex gap-3">
        <span class="text-gray-600 w-6 text-right">24</span>
        <div class="flex-1">
          <span class="text-primary-400">&lt;/style&gt;</span>
        </div>
      </div>
    </div>

    <!-- Error Summary -->
    <div class="px-4 py-3 bg-error-500/10 border-t border-error-500/20">
      <div class="text-error-500 text-xs font-semibold mb-2">⚠️ Problemas encontrados:</div>
      <div class="space-y-1 text-gray-400 text-xs">
        <div>• Linha 3: Falta fechar chave em interpolação</div>
        <div>• Linha 6: Método 'handleClick' não definido</div>
        <div>• Linha 13: Import 'ref' não utilizado</div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
// Componente que representa um arquivo .vue com erros
</script>
