<template>
  <section class="min-h-screen bg-secondary-500 flex items-center justify-center px-4 py-20 border-t border-primary-500/20" ref="sectionRef">
    <div class="max-w-6xl w-full">
      <!-- Header -->
      <div class="text-center mb-16">
        <div class="mb-6 flex justify-center" :class="{ 'animate-slideInDown': isVisible }" style="animation-delay: 0.15s">
          <div class="inline-block px-4 py-2 rounded-full border border-primary-400/50 bg-primary-500/10 backdrop-blur-sm">
            <span class="text-sm font-semibold text-primary-300">Depoimentos</span>
          </div>
        </div>

        <h2 class="text-4xl md:text-6xl font-bold text-white mb-4" :class="{ 'animate-slideInDown': isVisible }" style="animation-delay: 0.3s">
          O que nossos <span class="bg-gradient-to-r from-primary-400 to-primary-300 bg-clip-text text-transparent">alunos dizem</span>
        </h2>

        <p class="text-lg md:text-xl text-gray-100 max-w-2xl mx-auto" :class="{ 'animate-slideInUp': isVisible }" style="animation-delay: 0.45s">
          Histórias de sucesso de desenvolvedores que transformaram suas carreiras com o Método Componentização Extrema
        </p>
      </div>

      <!-- Testimonials grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div v-for="(testimonial, index) in testimonials" :key="index" :class="{ 'animate-slideInUp': isVisible }" :style="{ 'animation-delay': `${0.6 + index * 0.1}s` }">
          <TestimonialCard
            :text="testimonial.text"
            :name="testimonial.name"
            :role="testimonial.role"
          />
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import TestimonialCard from '~/components/TestimonialCard.vue'

interface Testimonial {
  text: string
  name: string
  role: string
}

const sectionRef = ref<HTMLElement | null>(null)
const isVisible = ref(false)

const testimonials: Testimonial[] = [
  {
    text: 'O Método Componentização Extrema mudou completamente minha forma de desenvolver. Consegui criar meu primeiro SaaS em 3 meses e já estou gerando receita.',
    name: 'Carlos Silva',
    role: 'Desenvolvedor Full Stack',
  },
  {
    text: 'Nunca pensei que seria possível aprender tanto em tão pouco tempo. O curso é prático, objetivo e realmente funciona. Recomendo para todos!',
    name: 'Marina Costa',
    role: 'Desenvolvedora Frontend',
  },
  {
    text: 'A estrutura do curso é perfeita. Comecei do zero e agora consigo criar aplicações profissionais com confiança. Meu portfólio melhorou muito.',
    name: 'João Santos',
    role: 'Iniciante em Programação',
  },
  {
    text: 'Como freelancer, esse método me permitiu aumentar meus preços e entregar projetos muito mais rápido. Minha produtividade triplicou!',
    name: 'Ana Oliveira',
    role: 'Desenvolvedora Freelancer',
  },
  {
    text: 'A qualidade do conteúdo é excepcional. Cada módulo é bem estruturado e os exemplos práticos são muito úteis. Já apliquei no meu trabalho.',
    name: 'Pedro Ferreira',
    role: 'Desenvolvedor Backend',
  },
  {
    text: 'Finalmente encontrei um curso que ensina não só a programar, mas como pensar como um desenvolvedor profissional. Muito obrigada!',
    name: 'Beatriz Lima',
    role: 'Desenvolvedora React',
  },
]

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
