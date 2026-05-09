<template>
  <section class="min-h-screen bg-secondary-500 flex items-center justify-center px-4 py-20 border-t border-primary-500/20" ref="sectionRef">
    <div class="max-w-4xl w-full">
      <!-- Header -->
      <div class="text-center mb-16">
        <div class="mb-6 flex justify-center" :class="{ 'animate-slideInDown': isVisible }" style="animation-delay: 0.15s">
          <div class="inline-block px-4 py-2 rounded-full border border-primary-400/50 bg-primary-500/10 backdrop-blur-sm">
            <span class="text-sm font-semibold text-primary-300">Conteúdo do Curso</span>
          </div>
        </div>

        <h2 class="text-4xl md:text-6xl font-bold text-white mb-4" :class="{ 'animate-slideInDown': isVisible }" style="animation-delay: 0.3s">
          Aprenda <span class="bg-gradient-to-r from-primary-400 to-primary-300 bg-clip-text text-transparent">passo a passo</span>
        </h2>

        <p class="text-lg md:text-xl text-gray-100 max-w-2xl mx-auto" :class="{ 'animate-slideInUp': isVisible }" style="animation-delay: 0.45s">
          Estrutura completa do curso com módulos práticos e teóricos para dominar o Método Componentização Extrema
        </p>
      </div>

      <!-- Course modules -->
      <div class="space-y-4">
        <!-- Part 1: Fundamentos Teóricos -->
        <div :class="{ 'animate-slideInUp': isVisible }" style="animation-delay: 0.6s">
          <CourseModuleCard
            moduleNumber="1"
            title="Fundamentos Teóricos"
            description="Introdução completa aos conceitos fundamentais"
            :modules="[
              {
                title: 'Frameworks Web Modernos',
                description: 'Entenda o que são frameworks, por que usá-los e como escolher o melhor para seu projeto'
              },
              {
                title: 'Anatomia de uma Aplicação',
                description: 'Aprenda como uma aplicação web funciona, desde o frontend até o backend'
              },
              {
                title: 'Boas Práticas e Empreendedorismo',
                description: 'Dicas essenciais para desenvolver com qualidade e pensar como empreendedor'
              }
            ]"
            content="Conteúdo teórico inicial que prepara você para entender os conceitos que serão aplicados nos módulos práticos."
          />
        </div>

        <!-- Part 2: Componentização Extrema -->
        <div :class="{ 'animate-slideInUp': isVisible }" style="animation-delay: 0.7s">
          <CourseModuleCard
            moduleNumber="2"
            title="Componentização Extrema"
            description="Domine a arte de criar componentes reutilizáveis"
            :modules="[
              {
                title: '2.1 - Setup Inicial',
                description: 'Instale Git, Node.js, editor de código e configure seu ambiente de desenvolvimento'
              },
              {
                title: '2.2 - Componentização com Nuxt',
                description: 'Aprenda Nuxt, instalação, sistema de componentização, props, eventos e muito mais'
              },
              {
                title: '2.3 - Versionamento de Código',
                description: 'Domine Git, GitHub, commits, branches e fluxo de trabalho profissional'
              },
              {
                title: '2.4 - Criação Rápida com IA',
                description: 'Crie sites e landing pages para venda imediata sem backend em apenas um dia'
              }
            ]"
            content="Aprenda a estruturar seus projetos de forma profissional e escalável usando o método de componentização extrema."
          />
        </div>

        <!-- Part 3: Aplicações Práticas -->
        <div :class="{ 'animate-slideInUp': isVisible }" style="animation-delay: 0.8s">
          <CourseModuleCard
            moduleNumber="3"
            title="Aplicações Práticas"
            description="Construa aplicações reais com autenticação e dados"
            :modules="[
              {
                title: '3.1 - Sistema de Cadastro com Auth',
                description: 'Crie um sistema simples de cadastro com CRUD e autenticação usando Supabase'
              },
              {
                title: '3.2 - Sistema de Agendamento',
                description: 'Desenvolva uma aplicação mais elaborada com sistema de agendamento integrado ao Supabase'
              }
            ]"
            content="Coloque em prática tudo que aprendeu criando aplicações reais com funcionalidades de autenticação e gerenciamento de dados."
          />
        </div>

        <!-- Part 4: Backend e Assinaturas -->
        <div :class="{ 'animate-slideInUp': isVisible }" style="animation-delay: 0.9s">
          <CourseModuleCard
            moduleNumber="4"
            title="Backend e Assinaturas"
            description="Domine Supabase e integração com Stripe"
            status="coming-soon"
            :modules="[
              {
                title: '4.1 - Supabase Auth',
                description: 'Tudo sobre autenticação: criar contas, recuperar senhas, gerenciar sessões'
              },
              {
                title: '4.2 - Supabase Escala',
                description: 'Criação de views, funções, otimização de performance e escalabilidade'
              },
              {
                title: '4.3 - Supabase Segurança',
                description: 'Aprenda sobre RLS (Row Level Security), JWT e boas práticas de segurança'
              },
              {
                title: '4.4 - Stripe',
                description: 'Integre Stripe para gerenciar assinaturas e pagamentos do seu SaaS'
              }
            ]"
            content="Construa um backend robusto e seguro com Supabase e implemente um sistema de pagamentos profissional com Stripe."
          />
        </div>

        <!-- Part 5: Publicação e Manutenção -->
        <div :class="{ 'animate-slideInUp': isVisible }" style="animation-delay: 1.0s">
          <CourseModuleCard
            moduleNumber="5"
            title="Publicação e Manutenção"
            description="Coloque sua aplicação em produção"
            status="coming-soon"
            :modules="[
              {
                title: '5.1 - Vercel',
                description: 'Publique sua aplicação na Vercel, configure domínio próprio e deploy automático'
              }
            ]"
            content="Aprenda a publicar sua aplicação em produção e mantê-la funcionando perfeitamente com as melhores práticas."
          />
        </div>

        <!-- Part 6: Projeto Final -->
        <div :class="{ 'animate-slideInUp': isVisible }" style="animation-delay: 1.1s">
          <CourseModuleCard
            moduleNumber="6"
            title="Projeto Final - SaaS Completo"
            description="Crie um SaaS do zero ao fim"
            status="coming-soon"
            :modules="[
              {
                title: '6.1 - SaaS Completo',
                description: 'Aplique tudo que aprendeu para criar um SaaS profissional com frontend, backend, autenticação e pagamentos'
              }
            ]"
            content="Seu projeto final será um SaaS completo, integrando todos os conceitos, tecnologias e boas práticas aprendidas durante o curso."
          />
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import CourseModuleCard from '~/components/CourseModuleCard.vue'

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
