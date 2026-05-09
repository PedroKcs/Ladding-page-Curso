<template>
  <div class="w-full">
    <button
      @click="isExpanded = !isExpanded"
      class="w-full bg-gradient-to-r from-secondary-600/60 to-secondary-700/60 border border-primary-500/30 rounded-xl p-4 md:p-6 hover:border-primary-400/50 hover:shadow-xl transition-all duration-300 text-left group"
    >
      <div class="flex items-center justify-between gap-3">
        <h3 class="text-base md:text-lg font-semibold text-white group-hover:text-primary-300 transition-colors">{{ question }}</h3>

        <!-- Expand icon -->
        <div
          class="w-8 h-8 md:w-10 md:h-10 rounded-lg bg-primary-500/20 flex items-center justify-center flex-shrink-0 transition-transform duration-300"
          :class="{ 'rotate-180': isExpanded }"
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
      <div v-if="isExpanded" class="overflow-hidden">
        <div class="bg-secondary-600/40 border border-t-0 border-primary-500/20 rounded-b-xl p-4 md:p-6">
          <p class="text-gray-200 text-sm md:text-base leading-relaxed">{{ answer }}</p>
        </div>
      </div>
    </transition>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

defineProps({
  question: {
    type: String,
    required: true,
  },
  answer: {
    type: String,
    required: true,
  },
})

const isExpanded = ref(false)
</script>
