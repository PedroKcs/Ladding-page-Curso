<template>
  <section class="min-h-screen bg-gradient-to-br from-secondary-500 via-secondary-600 to-primary-500 flex items-center justify-center px-4 py-20">
    <div class="max-w-4xl w-full text-center">
      <div class="mb-8">
        <Badge texto="Método componentização extrema" />
      </div>

      <h1 class="text-3xl md:text-6xl font-bold text-white mb-6 leading-tight">
        Crie seu <span class="relative inline-block">
          <span class="bg-gradient-to-r from-primary-400 to-primary-300 bg-clip-text text-transparent">SaaS</span>
          <span class="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-primary-400 to-primary-300" style="bottom: -2px;"></span>
        </span> com <br class="hidden md:block" /> Inteligencia Artificial em até <span class="bg-gradient-to-r from-primary-400 to-primary-300 bg-clip-text text-transparent">10x</span> mais rápido
      </h1>
      
      <p class="text-xl md:text-2xl text-gray-100 mb-12 leading-relaxed">
        Crie aplicativos e sites com inteligência artificial de forma segura e escalável, tendo total controle sobre seu código.
      </p>

      <div class="mt-16">
        <VideoPlayer videoId="dQw4w9WgXcQ" />
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import Badge from '~/components/Badge.vue'
import VideoPlayer from '~/components/VideoPlayer.vue'
</script>
