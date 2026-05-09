<template>
  <section class="min-h-screen bg-secondary-500 flex items-center justify-center px-4 py-20 border-t border-primary-500/20" ref="sectionRef">
    <div class="max-w-5xl w-full">
      <!-- Header -->
      <div class="text-center mb-16">
        <h2 class="text-4xl md:text-5xl font-bold text-white mb-4" :class="{ 'animate-slideInDown': isVisible }" style="animation-delay: 0.15s">
          Garanta sua Vaga no <span class="text-success-500">Pré-Lançamento</span>
        </h2>

        <p class="text-lg text-gray-300 max-w-2xl mx-auto" :class="{ 'animate-slideInUp': isVisible }" style="animation-delay: 0.3s">
          Curso ainda em gravação - Aproveite o desconto exclusivo de lançamento
        </p>
      </div>

      <!-- Main content -->
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-8" :class="{ 'animate-slideInUp': isVisible }" style="animation-delay: 0.45s">
        <!-- Left side - Price -->
        <div class="space-y-4">
          <!-- Original price -->
          <div class="bg-secondary-600/40 border border-primary-500/20 rounded-xl p-4 md:p-6">
            <p class="text-gray-400 text-xs md:text-sm mb-2">Preço após finalização do curso</p>
            <div class="flex items-center gap-2 md:gap-3 flex-wrap">
              <span class="text-2xl md:text-3xl font-bold text-gray-500 line-through">R$ 1.497,00</span>
              <span class="bg-error-500/20 border border-error-500/50 text-error-500 px-2 md:px-3 py-1 rounded-full text-xs font-bold">Não!</span>
            </div>
          </div>

          <!-- Current price -->
          <div class="bg-gradient-to-br from-success-500/20 to-success-600/20 border border-success-500/50 rounded-xl p-4 md:p-6">
            <div class="flex items-center justify-between mb-2 flex-wrap gap-2">
              <p class="text-success-400 text-xs md:text-sm font-semibold">Preço de Pré-Lançamento</p>
              <span class="bg-success-500 text-white px-2 md:px-3 py-1 rounded-full text-xs font-bold">67% OFF</span>
            </div>
            <p class="text-3xl md:text-5xl font-bold text-white mb-3">R$ 497,00</p>
            <p class="text-success-300 text-xs md:text-sm">ou 12x de <span class="font-bold">R$ 49,90</span></p>
          </div>
        </div>

        <!-- Right side - Benefits -->
        <div>
          <h3 class="text-white font-bold text-base md:text-lg mb-4 md:mb-6 flex items-center gap-2">
            <svg class="w-5 h-5 md:w-6 md:h-6 text-success-500 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
              <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd" />
            </svg>
            O que está incluído:
          </h3>

          <div class="space-y-2 md:space-y-3">
            <div class="flex items-start gap-2 md:gap-3">
              <svg class="w-4 h-4 md:w-5 md:h-5 text-success-500 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd" />
              </svg>
              <span class="text-gray-200 text-xs md:text-sm">Acesso vitalício ao curso completo</span>
            </div>

            <div class="flex items-start gap-2 md:gap-3">
              <svg class="w-4 h-4 md:w-5 md:h-5 text-success-500 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd" />
              </svg>
              <span class="text-gray-200 text-xs md:text-sm">Módulos liberados conforme gravação</span>
            </div>

            <div class="flex items-start gap-2 md:gap-3">
              <svg class="w-4 h-4 md:w-5 md:h-5 text-success-500 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd" />
              </svg>
              <span class="text-gray-200 text-xs md:text-sm">Projetos práticos e templates</span>
            </div>

            <div class="flex items-start gap-2 md:gap-3">
              <svg class="w-4 h-4 md:w-5 md:h-5 text-success-500 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd" />
              </svg>
              <span class="text-gray-200 text-xs md:text-sm">Suporte da comunidade exclusiva</span>
            </div>

            <div class="flex items-start gap-2 md:gap-3">
              <svg class="w-4 h-4 md:w-5 md:h-5 text-success-500 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd" />
              </svg>
              <span class="text-gray-200 text-xs md:text-sm">Atualizações gratuitas para sempre</span>
            </div>

            <div class="flex items-start gap-2 md:gap-3">
              <svg class="w-4 h-4 md:w-5 md:h-5 text-success-500 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd" />
              </svg>
              <span class="text-gray-200 text-xs md:text-sm">Certificado de conclusão</span>
            </div>
          </div>
        </div>
      </div>

      <!-- CTA Button -->
      <button class="w-full mt-8 md:mt-12 bg-success-500 hover:bg-success-600 text-white font-bold py-3 md:py-4 px-4 md:px-6 rounded-lg transition-all duration-300 hover:shadow-xl hover:shadow-success-500/50 text-base md:text-lg flex items-center justify-center gap-2">
        <svg class="w-4 h-4 md:w-5 md:h-5" fill="currentColor" viewBox="0 0 20 20">
          <path d="M5 9V7a2 2 0 012-2h6a2 2 0 012 2v2m-6 4a2 2 0 100-4 2 2 0 000 4z" />
        </svg>
        Garantir Minha Vaga - R$ 497,00
      </button>

      <!-- Limited time notice -->
      <p class="text-center text-warning-500 font-semibold text-xs md:text-sm mt-4 md:mt-6">
        ⏰ Oferta válida apenas durante o pré-lançamento
      </p>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'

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

.animate-slideInDown {
  animation: slideInDown 0.8s ease-in-out forwards;
  opacity: 0;
}

.animate-slideInUp {
  animation: slideInUp 0.8s ease-in-out forwards;
  opacity: 0;
}
</style>
