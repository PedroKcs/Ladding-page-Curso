<template>
  <div class="w-full max-w-4xl mx-auto">
    <div class="relative group">
      <!-- Borda com blur roxo -->
      <div class="absolute inset-0 bg-gradient-to-r from-primary-500 to-primary-400 rounded-2xl opacity-70 group-hover:opacity-100 transition-opacity duration-300 blur-2xl p-1 md:p-2"></div>
      
      <!-- Video Player -->
      <div class="relative bg-secondary-900 rounded-2xl overflow-hidden border-4 md:border-8 border-primary-500/50 group-hover:border-primary-500/90 transition-all duration-300 p-1 md:p-2">
        <!-- Iframe do YouTube -->
        <div class="aspect-video rounded-xl overflow-hidden">
          <iframe
            :src="`https://www.youtube.com/embed/${videoId}?rel=0&modestbranding=1`"
            class="w-full h-full"
            frameborder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowfullscreen
          ></iframe>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps({
  videoId: {
    type: String,
    required: true,
  },
})
</script>
