<template>
  <section class="min-h-screen bg-secondary-500 flex items-center justify-center px-4 py-20 border-t border-primary-500/20" ref="sectionRef">
    <div class="max-w-6xl w-full">
      <!-- Header -->
      <div class="text-center mb-16">
        <div class="mb-6 flex justify-center" :class="{ 'animate-slideInDown': isVisible }" style="animation-delay: 0.15s">
          <div class="inline-block px-4 py-2 rounded-full border border-primary-400/50 bg-primary-500/10 backdrop-blur-sm">
            <span class="text-sm font-semibold text-primary-300">Método Tradicional</span>
          </div>
        </div>

        <h2 class="text-4xl md:text-6xl font-bold text-white mb-4" :class="{ 'animate-slideInDown': isVisible }" style="animation-delay: 0.3s">
          Vibe <span class="bg-gradient-to-r from-primary-400 to-primary-300 bg-clip-text text-transparent">Coding</span>
        </h2>

        <p class="text-lg md:text-xl text-gray-100 max-w-2xl mx-auto" :class="{ 'animate-slideInUp': isVisible }" style="animation-delay: 0.45s">
          Método tradicional onde desenvolvedores enviam prompts aleatórios para IA, sem estrutura ou metodologia definida
        </p>
      </div>

      <!-- Chat Component -->
      <div :class="{ 'animate-slideInUp': isVisible }" style="animation-delay: 0.6s">
        <ChatMessage 
          titulo="Vibe Coding" 
          texto="Crie um aplicativo completo de gestão..."
        />
      </div>

      <!-- Problem Section -->
      <div class="mt-20 grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
        <!-- Left Column - Problem Description -->
        <div :class="{ 'animate-slideInLeft': isVisible }" style="animation-delay: 0.75s">
          <div class="flex items-center gap-3 mb-6">
            <span class="text-4xl">⚠️</span>
            <h3 class="text-3xl font-bold text-white">Problema</h3>
          </div>

          <p class="text-gray-100 leading-relaxed text-lg">
            Esta abordagem apresenta limitações significativas, uma vez que a inteligência artificial gera código sem considerar adequadamente os princípios fundamentais da arquitetura de software, tais como <span class="text-primary-400 font-semibold">componentização</span>, separação de responsabilidades e reutilização de código. Além disso, o sistema perde contexto facilmente ao longo das iterações, resultando em código <span class="text-error-500 font-semibold">ilegível</span>, propenso a <span class="text-error-500 font-semibold">vulnerabilidades de segurança</span> e sujeito a falhas em longo prazo, tornando a manutenção extremamente difícil e custosa. A falta de estrutura metodológica compromete a escalabilidade e a qualidade geral da solução.
          </p>
        </div>

        <!-- Right Column - Code File with Errors -->
        <div :class="{ 'animate-slideInRight': isVisible }" style="animation-delay: 0.9s">
          <CodeFileWithErrors />
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import ChatMessage from '~/components/ChatMessage.vue'
import CodeFileWithErrors from '~/components/CodeFileWithErrors.vue'

const sectionRef = ref<HTMLElement | null>(null)
const isVisible = ref(false)

let observer: IntersectionObserver | null = null

onMounted(() => {
  if (!sectionRef.value) return

  observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          isVisible.value = false
          
          requestAnimationFrame(() => {
            isVisible.value = true
          })
        } else {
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

.animate-slideInDown {
  animation: slideInDown 0.8s ease-in-out forwards;
  opacity: 0;
}

.animate-slideInUp {
  animation: slideInUp 0.8s ease-in-out forwards;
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
</style>
