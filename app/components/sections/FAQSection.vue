<template>
  <section class="min-h-screen bg-secondary-500 flex items-center justify-center px-4 py-20 border-t border-primary-500/20" ref="sectionRef">
    <div class="max-w-4xl w-full">
      <!-- Header -->
      <div class="text-center mb-8 md:mb-16">
        <div class="mb-6 flex justify-center" :class="{ 'animate-slideInDown': isVisible }" style="animation-delay: 0.15s">
          <div class="inline-block px-4 py-2 rounded-full border border-primary-400/50 bg-primary-500/10 backdrop-blur-sm">
            <span class="text-xs md:text-sm font-semibold text-primary-300">Dúvidas Frequentes</span>
          </div>
        </div>

        <h2 class="text-3xl md:text-6xl font-bold text-white mb-4" :class="{ 'animate-slideInDown': isVisible }" style="animation-delay: 0.3s">
          Perguntas <span class="bg-gradient-to-r from-primary-400 to-primary-300 bg-clip-text text-transparent">Frequentes</span>
        </h2>

        <p class="text-base md:text-xl text-gray-100 max-w-2xl mx-auto" :class="{ 'animate-slideInUp': isVisible }" style="animation-delay: 0.45s">
          Encontre respostas para as principais dúvidas sobre o curso
        </p>
      </div>

      <!-- FAQ items -->
      <div class="space-y-4">
        <div v-for="(faq, index) in faqs" :key="index" :class="{ 'animate-slideInUp': isVisible }" :style="{ 'animation-delay': `${0.6 + index * 0.08}s` }">
          <FAQCard :question="faq.question" :answer="faq.answer" />
        </div>
      </div>

      <!-- Contact section -->
      <div class="mt-8 md:mt-16 bg-gradient-to-r from-primary-500/10 to-primary-600/10 border border-primary-500/30 rounded-xl p-4 md:p-8 text-center" :class="{ 'animate-slideInUp': isVisible }" style="animation-delay: 1.2s">
        <h3 class="text-white font-bold text-base md:text-lg mb-2">Ainda tem dúvidas?</h3>
        <p class="text-gray-300 text-sm md:text-base mb-4">Entre em contato conosco através do email ou redes sociais</p>
        <a href="mailto:contato@metodocomponentizacao.com" class="inline-block text-primary-400 hover:text-primary-300 font-semibold transition-colors text-sm md:text-base">
          contato@metodocomponentizacao.com
        </a>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import FAQCard from '~/components/FAQCard.vue'

interface FAQ {
  question: string
  answer: string
}

const sectionRef = ref<HTMLElement | null>(null)
const isVisible = ref(false)

const faqs: FAQ[] = [
  {
    question: 'Como tenho acesso ao curso?',
    answer: 'Após confirmar o pagamento, os dados de login do curso serão enviados automaticamente para o email cadastrado. Você receberá um link de acesso à plataforma com suas credenciais. Basta fazer login e começar a estudar imediatamente.',
  },
  {
    question: 'Qual é o tempo de acesso ao curso?',
    answer: 'Você terá acesso ao curso por 1 ano a partir da data de compra. Durante este período, pode acessar todo o conteúdo quantas vezes quiser, em qualquer dispositivo. Após 1 ano, você pode renovar sua assinatura com desconto especial.',
  },
  {
    question: 'Como funciona a garantia?',
    answer: 'Oferecemos uma garantia de 7 dias. Se você acessar a plataforma e não ficar satisfeito com o curso, pode solicitar o reembolso total dentro deste período. Basta entrar em contato conosco e processaremos seu reembolso sem fazer perguntas.',
  },
  {
    question: 'Posso fazer parcelamento?',
    answer: 'Sim! Você pode parcelar o valor em até 12x de R$ 49,90 no cartão de crédito, sem juros. O parcelamento é processado automaticamente durante o checkout. Você terá acesso imediato ao curso após a confirmação do primeiro pagamento.',
  },
  {
    question: 'O curso é para iniciantes?',
    answer: 'Sim, o curso é totalmente para iniciantes! Começamos do zero, ensinando conceitos fundamentais até chegar em projetos avançados. Se você já tem experiência, também aproveitará muito com as boas práticas e metodologia de componentização extrema.',
  },
  {
    question: 'Preciso de conhecimentos prévios?',
    answer: 'Não é necessário ter experiência anterior em programação. O curso começa com os fundamentos teóricos e práticos. Você apenas precisa de um computador, internet e disposição para aprender. Recomendamos ter pelo menos noções básicas de lógica.',
  },
  {
    question: 'Posso baixar o conteúdo do curso?',
    answer: 'O conteúdo está disponível na plataforma online para streaming. Alguns materiais como PDFs, templates e projetos práticos podem ser baixados. Você pode acessar de qualquer dispositivo com internet durante o período de acesso.',
  },
  {
    question: 'Há certificado de conclusão?',
    answer: 'Sim! Ao completar todos os módulos do curso, você receberá um certificado digital de conclusão que pode ser compartilhado em seu LinkedIn e portfólio profissional. O certificado valida suas competências em Componentização Extrema.',
  },
  {
    question: 'Como funciona o suporte?',
    answer: 'Você terá acesso a uma comunidade exclusiva de alunos onde pode tirar dúvidas, compartilhar projetos e receber feedback. Também oferecemos suporte por email para questões técnicas. A comunidade é monitorada regularmente para garantir respostas rápidas.',
  },
  {
    question: 'Posso compartilhar minha conta?',
    answer: 'Não, cada conta é pessoal e intransferível. O compartilhamento de credenciais viola os termos de serviço. Cada pessoa deve ter sua própria conta para acessar o curso. Se você conhece alguém interessado, compartilhe o link de inscrição.',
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
