<template>
  <div class="w-full">
    <button
      @click="isExpanded = !isExpanded"
      class="w-full bg-gradient-to-r from-secondary-600/60 to-secondary-700/60 border border-primary-500/30 rounded-xl p-4 md:p-6 hover:border-primary-400/50 hover:shadow-xl transition-all duration-300 text-left group"
      :disabled="status === 'coming-soon'"
      :class="{ 'opacity-75 cursor-not-allowed': status === 'coming-soon' }"
    >
      <div class="flex items-start md:items-center justify-between gap-3">
        <div class="flex items-start md:items-center gap-3 md:gap-4 flex-1">
          <!-- Module number badge -->
          <div class="w-10 h-10 md:w-12 md:h-12 rounded-lg bg-primary-500/20 flex items-center justify-center flex-shrink-0 group-hover:bg-primary-500/30 transition-colors">
            <span class="text-base md:text-lg font-bold text-primary-300">{{ moduleNumber }}</span>
          </div>

          <!-- Title and description -->
          <div class="flex-1 min-w-0">
            <div class="flex items-center gap-2 md:gap-3 mb-1 flex-wrap">
              <h3 class="text-base md:text-xl font-bold text-white">{{ title }}</h3>
              <!-- Status badge -->
              <div
                v-if="status === 'released'"
                class="px-2 md:px-3 py-1 rounded-full bg-success-500/20 border border-success-500/50 flex items-center gap-1 flex-shrink-0"
              >
                <svg class="w-3 h-3 md:w-4 md:h-4 text-success-500" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd" />
                </svg>
                <span class="text-xs font-semibold text-success-500">Liberado</span>
              </div>
              <div
                v-else-if="status === 'coming-soon'"
                class="px-2 md:px-3 py-1 rounded-full bg-warning-500/20 border border-warning-500/50 flex items-center gap-1 flex-shrink-0"
              >
                <svg class="w-3 h-3 md:w-4 md:h-4 text-warning-500 animate-pulse" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-11a1 1 0 10-2 0v3.5a1 1 0 002 0V7z" />
                </svg>
                <span class="text-xs font-semibold text-warning-500">Em Gravação</span>
              </div>
            </div>
            <p class="text-gray-300 text-xs md:text-sm">{{ description }}</p>
          </div>
        </div>

        <!-- Expand icon -->
        <div
          class="w-9 h-9 md:w-10 md:h-10 rounded-lg bg-primary-500/20 flex items-center justify-center flex-shrink-0 transition-transform duration-300"
          :class="{ 'rotate-180': isExpanded, 'opacity-50': status === 'coming-soon' }"
        >
          <svg class="w-5 h-5 md:w-6 md:h-6 text-primary-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </div>
    </button>

    <!-- Expanded content -->
    <transition
      enter-active-class="transition-all duration-300"
      leave-active-class="transition-all duration-300"
      enter-from-class="opacity-0 max-h-0"
      enter-to-class="opacity-100 max-h-96"
      leave-from-class="opacity-100 max-h-96"
      leave-to-class="opacity-0 max-h-0"
    >
      <div v-if="isExpanded && status === 'released'" class="overflow-hidden">
        <div class="bg-secondary-600/40 border border-t-0 border-primary-500/20 rounded-b-xl p-4 md:p-6 space-y-4">
          <!-- Modules list -->
          <div v-if="modules && modules.length > 0" class="space-y-3">
            <div v-for="(module, index) in modules" :key="index" class="flex items-start gap-2 md:gap-3">
              <div class="w-5 h-5 md:w-6 md:h-6 rounded-full bg-primary-500/30 flex items-center justify-center flex-shrink-0 mt-0.5">
                <span class="text-xs font-bold text-primary-300">{{ index + 1 }}</span>
              </div>
              <div class="flex-1 min-w-0">
                <h4 class="text-white font-semibold text-sm md:text-base mb-1">{{ module.title }}</h4>
                <p class="text-gray-300 text-xs md:text-sm leading-relaxed">{{ module.description }}</p>
              </div>
            </div>
          </div>

          <!-- Content description -->
          <div v-if="content" class="pt-4 border-t border-primary-500/20">
            <p class="text-gray-200 text-xs md:text-sm leading-relaxed">{{ content }}</p>
          </div>
        </div>
      </div>
    </transition>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

interface Module {
  title: string
  description: string
}

defineProps({
  moduleNumber: {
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
  modules: {
    type: Array as () => Module[],
    required: false,
    default: () => [],
  },
  content: {
    type: String,
    required: false,
    default: '',
  },
  status: {
    type: String as () => 'released' | 'coming-soon',
    required: false,
    default: 'released',
  },
})

const isExpanded = ref(false)
</script>
