<template>
  <section class="min-h-screen bg-secondary-500 flex items-center justify-center px-4 py-20" ref="sectionRef">
    <div class="max-w-6xl w-full">
      <div class="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <!-- Coluna Esquerda -->
        <div class="flex flex-col justify-center">
          <div class="mb-6" :class="{ 'animate-slideInLeft': isVisible }" style="animation-delay: 0.15s">
            <Badge texto="Método exclusivo" />
          </div>

          <h2 class="text-3xl md:text-5xl font-bold text-white mb-4 leading-tight" :class="{ 'animate-slideInLeft': isVisible }" style="animation-delay: 0.3s">
            Componentização Extrema
          </h2>

          <p class="text-lg md:text-xl text-gray-100 mb-8 leading-relaxed" :class="{ 'animate-slideInLeft': isVisible }" style="animation-delay: 0.45s">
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
import { ref, onMounted, onUnmounted } from 'vue'
import Badge from '~/components/Badge.vue'
import AppInterfacePreview from '~/components/AppInterfacePreview.vue'

const sectionRef = ref<HTMLElement | null>(null)
const isVisible = ref(false)

let observer: IntersectionObserver | null = null

onMounted(() => {
  if (!sectionRef.value) return

  observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          // Resetar e disparar a animação
          isVisible.value = false
          
          requestAnimationFrame(() => {
            isVisible.value = true
          })
        } else {
          // Quando sai da viewport, resetar para poder animar novamente
          isVisible.value = false
        }
      })
    },
    {
      threshold: 0.2,
    }
  )

  observer.observe(sectionRef.value)
})

onUnmounted(() => {
  if (observer && sectionRef.value) {
    observer.unobserve(sectionRef.value)
  }
})
</script>

<style scoped>
@keyframes slideInLeft {
  from {
    opacity: 0;
    transform: translateX(-15px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

.animate-slideInLeft {
  animation: slideInLeft 0.8s ease-in-out forwards;
  opacity: 0;
}
</style>
