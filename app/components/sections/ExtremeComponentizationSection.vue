<template>
  <section class="min-h-screen bg-secondary-500 flex items-center justify-center px-4 py-20 border-t border-primary-500/20" ref="sectionRef">
    <div class="max-w-4xl w-full">
      <!-- Header -->
      <div class="text-center mb-16">
        <div class="mb-6 flex justify-center" :class="{ 'animate-slideInDown': isVisible }" style="animation-delay: 0.15s">
          <div class="inline-block px-4 py-2 rounded-full border border-primary-400/50 bg-primary-500/10 backdrop-blur-sm">
            <span class="text-sm font-semibold text-primary-300">Método Componentização Extrema</span>
          </div>
        </div>

        <h2 class="text-4xl md:text-6xl font-bold text-white mb-4" :class="{ 'animate-slideInDown': isVisible }" style="animation-delay: 0.3s">
          Componentização <span class="bg-gradient-to-r from-primary-400 to-primary-300 bg-clip-text text-transparent">Extrema</span>
        </h2>

        <p class="text-lg md:text-xl text-gray-100 max-w-2xl mx-auto" :class="{ 'animate-slideInUp': isVisible }" style="animation-delay: 0.45s">
          Método estruturado onde desenvolvedores criam componentes reutilizáveis e escaláveis com arquitetura bem definida
        </p>
      </div>

      <!-- Chat Component -->
      <div :class="{ 'animate-slideInUp': isVisible }" style="animation-delay: 0.6s">
        <ChatMessage 
          titulo="Método Componentização Extrema" 
          texto="Crie um componente chamado BaseButton e um componente BaseInput, coloque os componente no Index e ao ser clicado o button executa a funcao principal que esta no UseCustomer..."
        />
      </div>

      <!-- Result Section -->
      <div class="mt-20 grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
        <!-- Left Column - Why It Works -->
        <div :class="{ 'animate-slideInLeft': isVisible }" style="animation-delay: 0.75s">
          <div class="flex items-center gap-3 mb-6">
            <span class="text-4xl">✅</span>
            <h3 class="text-3xl font-bold text-white">Por que funciona</h3>
          </div>

          <p class="text-gray-100 leading-relaxed text-lg">
            Com o método de <span class="text-primary-400 font-semibold">componentização extrema</span>, você cria componentes de forma isolada, definindo claramente suas responsabilidades, métodos, funções e propriedades. Esses componentes são então importados e compostos dentro de outros componentes, construindo o aplicativo de maneira modular e estruturada. Esta abordagem segue rigorosamente os princípios de <span class="text-primary-400 font-semibold">design</span>, <span class="text-primary-400 font-semibold">código limpo</span> e <span class="text-primary-400 font-semibold">arquitetura de software</span>, garantindo que o código permaneça legível, escalável, seguro e, principalmente, sob seu total controle.
          </p>
        </div>

        <!-- Right Column - Folder Structure -->
        <div :class="{ 'animate-slideInRight': isVisible }" style="animation-delay: 0.9s">
          <FolderStructure />
        </div>
      </div>

      <!-- CTA Button -->
      <div class="mt-16 text-center" :class="{ 'animate-slideInUp': isVisible }" style="animation-delay: 1.05s">
        <ActionButton prompt="Começar Agora" @click="handleActionClick" />
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import ChatMessage from '~/components/ChatMessage.vue'
import FolderStructure from '~/components/FolderStructure.vue'
import ActionButton from '~/components/ActionButton.vue'

const sectionRef = ref<HTMLElement | null>(null)
const isVisible = ref(false)

let observer: IntersectionObserver | null = null

const handleActionClick = () => {
  console.log('Botão "Começar Agora" clicado')
}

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
