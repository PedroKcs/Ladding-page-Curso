<template>
  <div class="bg-gradient-to-br from-secondary-600/60 to-secondary-700/60 border border-primary-500/30 rounded-xl p-4 md:p-6 hover:border-primary-400/50 hover:shadow-xl hover:scale-105 transition-all duration-300 cursor-pointer">
    <!-- Icon -->
    <div class="w-12 h-12 md:w-14 md:h-14 rounded-lg bg-primary-500/20 flex items-center justify-center mb-3 md:mb-4 shadow-lg shadow-primary-500/20">
      <component :is="iconComponent" />
    </div>

    <!-- Title -->
    <h3 class="text-lg md:text-xl font-bold text-white mb-2 md:mb-3">{{ title }}</h3>

    <!-- Description -->
    <p class="text-gray-300 text-xs md:text-sm leading-relaxed mb-3 md:mb-4">{{ description }}</p>

    <!-- Tags -->
    <div v-if="tags && tags.length > 0" class="flex flex-wrap gap-2">
      <span 
        v-for="tag in tags" 
        :key="tag"
        class="px-2 md:px-3 py-1 text-xs font-semibold rounded-full bg-primary-500/20 text-primary-300 border border-primary-500/30"
      >
        {{ tag }}
      </span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import ManagementIcon from '~/components/icons/ManagementIcon.vue'
import DeliveryIcon from '~/components/icons/DeliveryIcon.vue'
import HealthIcon from '~/components/icons/HealthIcon.vue'
import SocialIcon from '~/components/icons/SocialIcon.vue'
import MembershipIcon from '~/components/icons/MembershipIcon.vue'
import LandingIcon from '~/components/icons/LandingIcon.vue'
import EcommerceIcon from '~/components/icons/EcommerceIcon.vue'
import SaasIcon from '~/components/icons/SaasIcon.vue'
import EducationIcon from '~/components/icons/EducationIcon.vue'

const props = defineProps({
  icon: {
    type: String,
    required: true,
  },
  title: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  tags: {
    type: Array as () => string[],
    required: false,
    default: () => [],
  },
})

const iconComponents = {
  management: ManagementIcon,
  delivery: DeliveryIcon,
  health: HealthIcon,
  social: SocialIcon,
  membership: MembershipIcon,
  landing: LandingIcon,
  ecommerce: EcommerceIcon,
  saas: SaasIcon,
  education: EducationIcon,
}

const iconComponent = computed(() => {
  return iconComponents[props.icon as keyof typeof iconComponents] || ManagementIcon
})
</script>
