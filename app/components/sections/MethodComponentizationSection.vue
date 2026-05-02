<template>
  <section class="min-h-screen bg-secondary-500 flex items-center justify-center px-4 py-20">
    <div class="max-w-6xl w-full">
      <div class="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <!-- Coluna Esquerda -->
        <div class="flex flex-col justify-center">
          <div class="mb-6">
            <Badge texto="Método exclusivo" />
          </div>

          <h2 class="text-3xl md:text-5xl font-bold text-white mb-4 leading-tight">
            Componentização Extrema
          </h2>

          <p class="text-lg md:text-xl text-gray-100 mb-8 leading-relaxed">
            Desenvolva aplicativos com inteligência artificial de forma segura, escalável com total controle sobre o seu código
          </p>
        </div>

        <!-- Coluna Direita -->
        <div class="flex items-center justify-center">
          <AppInterfacePreview />
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import Badge from '~/components/Badge.vue'
import AppInterfacePreview from '~/components/AppInterfacePreview.vue'
</script>
