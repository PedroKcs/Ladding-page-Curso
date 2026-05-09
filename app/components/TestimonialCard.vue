<template>
  <div class="bg-gradient-to-br from-secondary-600/60 to-secondary-700/60 border border-primary-500/30 rounded-xl p-6 hover:border-primary-400/50 hover:shadow-xl hover:scale-105 transition-all duration-300">
    <!-- Quote mark -->
    <div class="mb-4">
      <svg class="w-8 h-8 text-primary-400/40" fill="currentColor" viewBox="0 0 24 24">
        <path d="M3 21c3 0 7-1 7-8V5c0-1.25-4.716-5-7-5-1.002 0-2 .75-2 1.972V11c0 1.25.75 4 4 4 1 0 1 0 1 1v1c-1 0-4 0-4-4s.75-6.972 2-6.972c3 0 4 2.5 4 6.5s-1 5-4 5c-1 0-1 .008-1 1.031V20c0 1 0 1 1 1z" />
      </svg>
    </div>

    <!-- Testimonial text -->
    <p class="text-gray-100 text-base leading-relaxed mb-6 min-h-20">{{ text }}</p>

    <!-- Author info -->
    <div class="flex items-center gap-4 pt-4 border-t border-primary-500/20">
      <!-- Avatar -->
      <div class="w-12 h-12 rounded-full bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center flex-shrink-0 shadow-lg shadow-primary-500/30">
        <span class="text-lg font-bold text-white">{{ getInitials(name) }}</span>
      </div>

      <!-- Author details -->
      <div class="flex-1">
        <h4 class="text-white font-semibold text-sm">{{ name }}</h4>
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
