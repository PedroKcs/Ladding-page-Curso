<template>
  <div class="bg-gradient-to-br from-secondary-600/60 to-secondary-700/60 border border-primary-500/30 rounded-xl p-4 md:p-6 hover:border-primary-400/50 hover:shadow-xl hover:scale-105 transition-all duration-300">
    <!-- User icon -->
    <div class="mb-4 md:mb-6">
      <svg class="w-6 h-6 md:w-8 md:h-8 text-primary-400" style="filter: drop-shadow(0 0 15px rgba(159, 103, 239, 0.8))" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
      </svg>
    </div>

    <!-- Testimonial text -->
    <p class="text-gray-100 text-sm md:text-base leading-relaxed mb-4 md:mb-6 min-h-20">{{ text }}</p>

    <!-- Author info -->
    <div class="flex items-center gap-3 md:gap-4 pt-4 md:pt-4 border-t border-primary-500/20">
      <!-- Avatar -->
      <div class="w-10 h-10 md:w-12 md:h-12 rounded-full bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center flex-shrink-0 shadow-lg shadow-primary-500/30">
        <span class="text-sm md:text-lg font-bold text-white">{{ getInitials(name) }}</span>
      </div>

      <!-- Author details -->
      <div class="flex-1 min-w-0">
        <h4 class="text-white font-semibold text-xs md:text-sm">{{ name }}</h4>
        <p class="text-gray-400 text-xs">{{ role }}</p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps({
  text: {
    type: String,
    required: true,
  },
  name: {
    type: String,
    required: true,
  },
  role: {
    type: String,
    required: true,
  },
})

const getInitials = (name: string): string => {
  return name
    .split(' ')
    .map((word) => word[0])
    .join('')
    .toUpperCase()
    .slice(0, 2)
}
</script>
