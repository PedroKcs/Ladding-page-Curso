<template>
  <section class="min-h-screen bg-secondary-500 flex items-center justify-center px-4 py-20 border-t border-primary-500/20" ref="sectionRef">
    <div class="max-w-7xl w-full">
      <!-- Header -->
      <div class="text-center mb-16">
        <div class="mb-6 flex justify-center" :class="{ 'animate-slideInDown': isVisible }" style="animation-delay: 0.15s">
          <div class="inline-block px-4 py-2 rounded-full border border-primary-400/50 bg-primary-500/10 backdrop-blur-sm">
            <span class="text-sm font-semibold text-primary-300">Possibilidades</span>
          </div>
        </div>

        <h2 class="text-4xl md:text-6xl font-bold text-white mb-4" :class="{ 'animate-slideInDown': isVisible }" style="animation-delay: 0.3s">
          Crie qualquer tipo de <span class="bg-gradient-to-r from-primary-400 to-primary-300 bg-clip-text text-transparent">Aplicativo</span>
        </h2>

        <p class="text-lg md:text-xl text-gray-100 max-w-2xl mx-auto" :class="{ 'animate-slideInUp': isVisible }" style="animation-delay: 0.45s">
          Com o método de componentização extrema, você pode desenvolver qualquer tipo de aplicação web moderna
        </p>
      </div>

      <!-- Cards Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div :class="{ 'animate-slideInUp': isVisible }" style="animation-delay: 0.6s">
          <AppTypeCard 
            icon="management"
            title="Aplicativos de Gestão"
            description="Sistemas completos para gerenciar negócios, com dashboards, relatórios e controle de usuários"
            :tags="['CRM', 'ERP', 'Estoque', 'Financeiro']"
          />
        </div>

        <div :class="{ 'animate-slideInUp': isVisible }" style="animation-delay: 0.7s">
          <AppTypeCard 
            icon="delivery"
            title="Apps de Delivery"
            description="Plataformas de entrega, marketplaces de comida, logística e rastreamento em tempo real"
            :tags="['Pedidos', 'Rastreio', 'Pagamentos', 'Notificações']"
          />
        </div>

        <div :class="{ 'animate-slideInUp': isVisible }" style="animation-delay: 0.8s">
          <AppTypeCard 
            icon="health"
            title="Apps de Saúde"
            description="Telemedicina, agendamento de consultas, prontuários eletrônicos e gestão hospitalar"
            :tags="['Telemedicina', 'Agendamento', 'Prontuário', 'Receitas']"
          />
        </div>

        <div :class="{ 'animate-slideInUp': isVisible }" style="animation-delay: 0.9s">
          <AppTypeCard 
            icon="social"
            title="Redes Sociais"
            description="Plataformas de interação social, fóruns, comunidades e aplicativos de mensagens"
            :tags="['Feed', 'Chat', 'Notificações', 'Perfis']"
          />
        </div>

        <div :class="{ 'animate-slideInUp': isVisible }" style="animation-delay: 1.0s">
          <AppTypeCard 
            icon="membership"
            title="Áreas de Membros"
            description="Plataformas de cursos online, conteúdo exclusivo, assinaturas e comunidades privadas"
            :tags="['Cursos', 'Assinaturas', 'Conteúdo', 'Certificados']"
          />
        </div>

        <div :class="{ 'animate-slideInUp': isVisible }" style="animation-delay: 1.1s">
          <AppTypeCard 
            icon="landing"
            title="Landing Pages"
            description="Páginas de vendas, captura de leads, portfólios e sites institucionais de alta conversão"
            :tags="['Vendas', 'Leads', 'SEO', 'Analytics']"
          />
        </div>

        <div :class="{ 'animate-slideInUp': isVisible }" style="animation-delay: 1.2s">
          <AppTypeCard 
            icon="ecommerce"
            title="E-commerce"
            description="Lojas virtuais completas, marketplaces, sistemas de pagamento e gestão de estoque"
            :tags="['Carrinho', 'Checkout', 'Pagamentos', 'Produtos']"
          />
        </div>

        <div :class="{ 'animate-slideInUp': isVisible }" style="animation-delay: 1.3s">
          <AppTypeCard 
            icon="saas"
            title="SaaS"
            description="Software como serviço, ferramentas B2B, automações e plataformas multi-tenant"
            :tags="['Multi-tenant', 'API', 'Webhooks', 'Integrações']"
          />
        </div>

        <div :class="{ 'animate-slideInUp': isVisible }" style="animation-delay: 1.4s">
          <AppTypeCard 
            icon="education"
            title="Plataformas de Ensino"
            description="LMS, cursos online, avaliações, certificados e gestão de alunos"
            :tags="['LMS', 'Aulas', 'Avaliações', 'Progresso']"
          />
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import AppTypeCard from '~/components/AppTypeCard.vue'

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
