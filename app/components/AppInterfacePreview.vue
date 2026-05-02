<template>
  <div ref="containerRef" class="w-full h-full bg-gradient-to-br from-secondary-600 to-secondary-700 rounded-2xl p-6 border border-primary-500/20" :class="{ 'animate-fadeIn': isVisible }">
    <!-- Header -->
    <div class="flex items-center justify-between mb-8" :class="{ 'animate-slideInDown': isVisible }" style="animation-delay: 0.15s">
      <div class="flex items-center gap-3">
        <div class="w-8 h-8 rounded-lg bg-primary-500/30 flex items-center justify-center">
          <div class="w-4 h-4 bg-primary-400 rounded-sm"></div>
        </div>
        <div class="w-24 h-2 bg-secondary-500 rounded-full"></div>
      </div>
      <div class="flex gap-2">
        <div class="w-3 h-3 bg-secondary-500 rounded-full"></div>
        <div class="w-3 h-3 bg-secondary-500 rounded-full"></div>
        <div class="w-3 h-3 bg-secondary-500 rounded-full"></div>
      </div>
    </div>

    <!-- Content Section -->
    <div class="grid grid-cols-3 gap-4 mb-8" :class="{ 'animate-slideInLeft': isVisible }" style="animation-delay: 0.3s">
      <!-- Left Content -->
      <div class="col-span-2">
        <div class="w-32 h-3 bg-secondary-500 rounded-full mb-3"></div>
        <div class="w-full h-2 bg-secondary-500/60 rounded-full mb-2"></div>
        <div class="w-full h-2 bg-secondary-500/60 rounded-full mb-4"></div>
        <div class="flex gap-2">
          <div class="w-16 h-2 bg-secondary-500/40 rounded-full"></div>
          <div class="w-16 h-2 bg-secondary-500/40 rounded-full"></div>
        </div>
      </div>

      <!-- Right Highlight Box -->
      <div class="bg-primary-500/10 border-2 border-dashed border-primary-400/50 rounded-lg p-4 flex items-center justify-center" :class="{ 'animate-slideInRight': isVisible }" style="animation-delay: 0.45s">
        <div class="text-center">
          <div class="w-12 h-12 bg-primary-500/20 rounded-lg mx-auto mb-2"></div>
          <div class="w-20 h-1 bg-primary-400/30 rounded-full mx-auto"></div>
        </div>
      </div>
    </div>

    <!-- Cards Grid -->
    <div class="grid grid-cols-3 gap-4">
      <div class="bg-secondary-600/50 border border-primary-500/10 rounded-xl p-4 h-24 flex flex-col justify-between" :class="{ 'animate-slideInUp': isVisible }" style="animation-delay: 0.6s">
        <div class="w-8 h-8 bg-primary-500/20 rounded-lg"></div>
        <div class="space-y-2">
          <div class="w-16 h-2 bg-secondary-500 rounded-full"></div>
          <div class="w-12 h-1 bg-secondary-500/50 rounded-full"></div>
        </div>
      </div>

      <div class="bg-secondary-600/50 border border-primary-500/10 rounded-xl p-4 h-24 flex flex-col justify-between" :class="{ 'animate-slideInUp': isVisible }" style="animation-delay: 0.75s">
        <div class="w-8 h-8 bg-primary-500/20 rounded-lg"></div>
        <div class="space-y-2">
          <div class="w-16 h-2 bg-secondary-500 rounded-full"></div>
          <div class="w-12 h-1 bg-secondary-500/50 rounded-full"></div>
        </div>
      </div>

      <div class="bg-secondary-600/50 border border-primary-500/10 rounded-xl p-4 h-24 flex flex-col justify-between" :class="{ 'animate-slideInUp': isVisible }" style="animation-delay: 0.9s">
        <div class="w-8 h-8 bg-primary-500/20 rounded-lg"></div>
        <div class="space-y-2">
          <div class="w-16 h-2 bg-secondary-500 rounded-full"></div>
          <div class="w-12 h-1 bg-secondary-500/50 rounded-full"></div>
        </div>
      </div>
    </div>

    <!-- Accent Line -->
    <div class="mt-6 h-1 bg-gradient-to-r from-primary-500/50 via-primary-400/30 to-transparent rounded-full" :class="{ 'animate-slideInUp': isVisible }" style="animation-delay: 1.05s"></div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'

const containerRef = ref<HTMLElement | null>(null)
const isVisible = ref(false)
let hasAnimated = false

let observer: IntersectionObserver | null = null

onMounted(() => {
  if (!containerRef.value) return

  observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          // Resetar e disparar a animação
          isVisible.value = false
          hasAnimated = false
          
          // Usar requestAnimationFrame para garantir que o reset seja processado
          requestAnimationFrame(() => {
            isVisible.value = true
            hasAnimated = true
          })
        } else {
          // Quando sai da viewport, resetar para poder animar novamente
          isVisible.value = false
          hasAnimated = false
        }
      })
    },
    {
      threshold: 0.2, // Dispara quando 20% do elemento está visível
    }
  )

  observer.observe(containerRef.value)
})

onUnmounted(() => {
  if (observer && containerRef.value) {
    observer.unobserve(containerRef.value)
  }
})
</script>

<style scoped>
@keyframes fadeIn {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

@keyframes slideInDown {
  from {
    opacity: 0;
    transform: translateY(-15px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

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

@keyframes slideInRight {
  from {
    opacity: 0;
    transform: translateX(15px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

@keyframes slideInUp {
  from {
    opacity: 0;
    transform: translateY(15px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.animate-fadeIn {
  animation: fadeIn 0.8s ease-in-out forwards;
}

.animate-slideInDown {
  animation: slideInDown 0.8s ease-in-out forwards;
  opacity: 0;
}

.animate-slideInLeft {
  animation: slideInLeft 0.8s ease-in-out forwards;
  opacity: 0;
}

.animate-slideInRight {
  animation: slideInRight 0.8s ease-in-out forwards;
  opacity: 0;
}

.animate-slideInUp {
  animation: slideInUp 0.8s ease-in-out forwards;
  opacity: 0;
}
</style>
