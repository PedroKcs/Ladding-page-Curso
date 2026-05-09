<template>
  <div class="w-full h-full flex items-center justify-center">
    <svg viewBox="0 0 48 48" class="w-8 h-8">
      <!-- Background glow -->
      <defs>
        <filter id="glow-social">
          <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
          <feMerge> 
            <feMergeNode in="coloredBlur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
      </defs>
      
      <!-- Chat bubbles -->
      <path d="M8 16 Q8 12 12 12 L28 12 Q32 12 32 16 L32 24 Q32 28 28 28 L16 28 L12 32 L12 28 Q8 28 8 24 Z" 
            fill="#6531C7" 
            opacity="0.8" 
            filter="url(#glow-social)"/>
      
      <path d="M16 20 Q16 16 20 16 L36 16 Q40 16 40 20 L40 28 Q40 32 36 32 L24 32 L20 36 L20 32 Q16 32 16 28 Z" 
            fill="#9f67ef" 
            opacity="0.7"/>
      
      <!-- Message lines -->
      <rect x="12" y="18" width="12" height="2" rx="1" fill="#cfb3f7" opacity="0.9"/>
      <rect x="12" y="22" width="8" height="2" rx="1" fill="#cfb3f7" opacity="0.7"/>
      
      <rect x="20" y="22" width="10" height="2" rx="1" fill="#1E1B22" opacity="0.8"/>
      <rect x="20" y="26" width="6" height="2" rx="1" fill="#1E1B22" opacity="0.6"/>
      
      <!-- Connection dots -->
      <circle cx="12" cy="8" r="2" fill="#9f67ef" opacity="0.6"/>
      <circle cx="24" cy="6" r="2" fill="#6531C7" opacity="0.8"/>
      <circle cx="36" cy="8" r="2" fill="#cfb3f7" opacity="0.7"/>
      
      <!-- Connection lines -->
      <path d="M14 8 L22 6 M26 6 L34 8" stroke="#9f67ef" stroke-width="1.5" opacity="0.5"/>
    </svg>
  </div>
</template>

<script setup lang="ts">
</script>