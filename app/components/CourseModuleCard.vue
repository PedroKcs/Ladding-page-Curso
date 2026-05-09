<template>
  <div class="w-full">
    <button
      @click="isExpanded = !isExpanded"
      class="w-full bg-gradient-to-r from-secondary-600/60 to-secondary-700/60 border border-primary-500/30 rounded-xl p-6 hover:border-primary-400/50 hover:shadow-xl transition-all duration-300 text-left group"
    >
      <div class="flex items-center justify-between">
        <div class="flex items-center gap-4 flex-1">
          <!-- Module number badge -->
          <div class="w-12 h-12 rounded-lg bg-primary-500/20 flex items-center justify-center flex-shrink-0 group-hover:bg-primary-500/30 transition-colors">
            <span class="text-lg font-bold text-primary-300">{{ moduleNumber }}</span>
          </div>

          <!-- Title and description -->
          <div class="flex-1">
            <h3 class="text-xl font-bold text-white mb-1">{{ title }}</h3>
            <p class="text-gray-300 text-sm">{{ description }}</p>
          </div>
        </div>

        <!-- Expand icon -->
        <div
          class="w-10 h-10 rounded-lg bg-primary-500/20 flex items-center justify-center flex-shrink-0 transition-transform duration-300"
          :class="{ 'rotate-180': isExpanded }"
        >
          <svg class="w-6 h-6 text-primary-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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
      <div v-if="isExpanded" class="overflow-hidden">
        <div class="bg-secondary-600/40 border border-t-0 border-primary-500/20 rounded-b-xl p-6 space-y-4">
          <!-- Modules list -->
          <div v-if="modules && modules.length > 0" class="space-y-3">
            <div v-for="(module, index) in modules" :key="index" class="flex items-start gap-3">
              <div class="w-6 h-6 rounded-full bg-primary-500/30 flex items-center justify-center flex-shrink-0 mt-1">
                <span class="text-xs font-bold text-primary-300">{{ index + 1 }}</span>
              </div>
              <div class="flex-1">
                <h4 class="text-white font-semibold mb-1">{{ module.title }}</h4>
                <p class="text-gray-300 text-sm leading-relaxed">{{ module.description }}</p>
              </div>
            </div>
          </div>

          <!-- Content description -->
          <div v-if="content" class="pt-4 border-t border-primary-500/20">
            <p class="text-gray-200 text-sm leading-relaxed">{{ content }}</p>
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
})

const isExpanded = ref(false)
</script>
