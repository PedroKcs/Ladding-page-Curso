<template>
  <div class="w-full h-full flex items-center justify-center">
    <svg viewBox="0 0 48 48" class="w-8 h-8">
      <!-- Background glow -->
      <defs>
        <filter id="glow-saas">
          <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
          <feMerge> 
            <feMergeNode in="coloredBlur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
      </defs>
      
      <!-- Cloud base -->
      <path d="M12 28 Q8 28 8 24 Q8 20 12 20 Q12 16 16 16 Q20 16 20 20 Q24 18 28 20 Q32 20 32 24 Q36 24 36 28 Q36 32 32 32 L12 32 Q8 32 8 28" 
            fill="#6531C7" 
            opacity="0.8" 
            filter="url(#glow-saas)"/>
      
      <!-- Server racks inside cloud -->
      <rect x="14" y="22" width="3" height="6" rx="0.5" fill="#cfb3f7" opacity="0.9"/>
      <rect x="18" y="24" width="3" height="4" rx="0.5" fill="#cfb3f7" opacity="0.7"/>
      <rect x="22" y="23" width="3" height="5" rx="0.5" fill="#cfb3f7" opacity="0.8"/>
      <rect x="26" y="25" width="3" height="3" rx="0.5" fill="#cfb3f7" opacity="0.6"/>
      
      <!-- Connection nodes -->
      <circle cx="12" cy="12" r="2" fill="#9f67ef" opacity="0.8"/>
      <circle cx="24" cy="8" r="2" fill="#6531C7" opacity="0.9"/>
      <circle cx="36" cy="12" r="2" fill="#9f67ef" opacity="0.8"/>
      <circle cx="40" cy="24" r="2" fill="#cfb3f7" opacity="0.7"/>
      
      <!-- API connection lines -->
      <path d="M14 12 L22 8 M26 8 L34 12 M36 14 L38 22" 
            stroke="#9f67ef" 
            stroke-width="1.5" 
            opacity="0.6"/>
      
      <!-- Data flow indicators -->
      <path d="M12 36 L16 36 M20 36 L24 36 M28 36 L32 36" 
            stroke="#cfb3f7" 
            stroke-width="2" 
            opacity="0.5"/>
    </svg>
  </div>
</template>

<script setup lang="ts">
</script>