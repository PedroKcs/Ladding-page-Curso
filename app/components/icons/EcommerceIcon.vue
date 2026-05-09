<template>
  <div class="w-full h-full flex items-center justify-center">
    <svg viewBox="0 0 48 48" class="w-8 h-8">
      <!-- Background glow -->
      <defs>
        <filter id="glow-ecommerce">
          <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
          <feMerge> 
            <feMergeNode in="coloredBlur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
      </defs>
      
      <!-- Shopping cart -->
      <path d="M8 12 L12 12 L16 28 L36 28 L40 16 L14 16" 
            stroke="#6531C7" 
            stroke-width="2.5" 
            fill="none" 
            opacity="0.9" 
            filter="url(#glow-ecommerce)"/>
      
      <!-- Cart wheels -->
      <circle cx="18" cy="34" r="2.5" fill="none" stroke="#9f67ef" stroke-width="2" opacity="0.8"/>
      <circle cx="32" cy="34" r="2.5" fill="none" stroke="#9f67ef" stroke-width="2" opacity="0.8"/>
      <circle cx="18" cy="34" r="1" fill="#6531C7"/>
      <circle cx="32" cy="34" r="1" fill="#6531C7"/>
      
      <!-- Products in cart -->
      <rect x="20" y="20" width="4" height="4" rx="1" fill="#9f67ef" opacity="0.7"/>
      <rect x="26" y="18" width="4" height="6" rx="1" fill="#cfb3f7" opacity="0.8"/>
      <rect x="32" y="22" width="3" height="3" rx="1" fill="#9f67ef" opacity="0.6"/>
      
      <!-- Price tag -->
      <path d="M38 8 L44 8 L44 14 L41 17 L38 14 Z" fill="#6531C7" opacity="0.8"/>
      <circle cx="41" cy="11" r="1" fill="#cfb3f7"/>
      
      <!-- Shopping bag -->
      <path d="M4 20 Q4 18 6 18 L10 18 Q12 18 12 20 L12 28 Q12 30 10 30 L6 30 Q4 30 4 28 Z" 
            fill="#9f67ef" 
            opacity="0.6"/>
      <path d="M6 18 L6 16 Q6 14 8 14 Q10 14 10 16 L10 18" 
            stroke="#cfb3f7" 
            stroke-width="1.5" 
            fill="none"/>
    </svg>
  </div>
</template>

<script setup lang="ts">
</script>