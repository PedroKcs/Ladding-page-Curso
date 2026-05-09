<template>
  <div class="w-full h-full flex items-center justify-center">
    <svg viewBox="0 0 48 48" class="w-8 h-8">
      <!-- Background glow -->
      <defs>
        <filter id="glow-health">
          <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
          <feMerge> 
            <feMergeNode in="coloredBlur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
      </defs>
      
      <!-- Cross background -->
      <circle cx="24" cy="24" r="16" fill="none" stroke="#9f67ef" stroke-width="2" opacity="0.6" filter="url(#glow-health)"/>
      
      <!-- Medical cross -->
      <rect x="21" y="12" width="6" height="24" rx="1" fill="#6531C7" opacity="0.9"/>
      <rect x="12" y="21" width="24" height="6" rx="1" fill="#6531C7" opacity="0.9"/>
      
      <!-- Heart pulse line -->
      <path d="M8 32 L12 32 L14 28 L16 36 L18 20 L20 32 L24 32" 
            stroke="#cfb3f7" 
            stroke-width="2" 
            fill="none" 
            opacity="0.8"/>
      
      <!-- Medical dots -->
      <circle cx="32" cy="16" r="1.5" fill="#9f67ef" opacity="0.7"/>
      <circle cx="36" cy="20" r="1.5" fill="#9f67ef" opacity="0.7"/>
      <circle cx="32" cy="32" r="1.5" fill="#cfb3f7" opacity="0.8"/>
    </svg>
  </div>
</template>

<script setup lang="ts">
</script>