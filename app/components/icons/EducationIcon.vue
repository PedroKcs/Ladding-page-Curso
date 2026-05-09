<template>
  <div class="w-full h-full flex items-center justify-center">
    <svg viewBox="0 0 48 48" class="w-8 h-8">
      <!-- Background glow -->
      <defs>
        <filter id="glow-education">
          <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
          <feMerge> 
            <feMergeNode in="coloredBlur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
      </defs>
      
      <!-- Graduation cap -->
      <path d="M8 20 L24 12 L40 20 L24 28 Z" 
            fill="#6531C7" 
            opacity="0.8" 
            filter="url(#glow-education)"/>
      
      <!-- Cap top -->
      <path d="M36 18 L40 20 L40 24 L38 25 Z" 
            fill="#9f67ef" 
            opacity="0.9"/>
      
      <!-- Tassel -->
      <circle cx="40" cy="24" r="1.5" fill="#cfb3f7" opacity="0.8"/>
      <path d="M40 25.5 L40 30" stroke="#cfb3f7" stroke-width="1.5" opacity="0.7"/>
      
      <!-- Book/diploma -->
      <rect x="16" y="30" width="16" height="10" rx="1" fill="#9f67ef" opacity="0.7"/>
      <rect x="18" y="32" width="12" height="2" rx="0.5" fill="#cfb3f7" opacity="0.8"/>
      <rect x="18" y="35" width="8" height="1.5" rx="0.5" fill="#cfb3f7" opacity="0.6"/>
      <rect x="18" y="37.5" width="10" height="1.5" rx="0.5" fill="#cfb3f7" opacity="0.6"/>
      
      <!-- Knowledge symbols -->
      <circle cx="12" cy="32" r="1.5" fill="#9f67ef" opacity="0.6"/>
      <circle cx="36" cy="32" r="1.5" fill="#9f67ef" opacity="0.6"/>
      <path d="M10.5 32 L13.5 32 M12 30.5 L12 33.5" stroke="#cfb3f7" stroke-width="1" opacity="0.7"/>
      <path d="M34.5 32 L37.5 32 M36 30.5 L36 33.5" stroke="#cfb3f7" stroke-width="1" opacity="0.7"/>
    </svg>
  </div>
</template>

<script setup lang="ts">
</script>