<template>
  <div class="w-full h-full flex items-center justify-center">
    <svg viewBox="0 0 48 48" class="w-8 h-8">
      <!-- Background glow -->
      <defs>
        <filter id="glow-landing">
          <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
          <feMerge> 
            <feMergeNode in="coloredBlur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
      </defs>
      
      <!-- Browser window -->
      <rect x="8" y="12" width="32" height="24" rx="3" fill="none" stroke="#9f67ef" stroke-width="2" filter="url(#glow-landing)"/>
      
      <!-- Browser header -->
      <rect x="8" y="12" width="32" height="6" rx="3" fill="#6531C7" opacity="0.8"/>
      <circle cx="12" cy="15" r="1" fill="#cfb3f7" opacity="0.9"/>
      <circle cx="16" cy="15" r="1" fill="#cfb3f7" opacity="0.7"/>
      <circle cx="20" cy="15" r="1" fill="#cfb3f7" opacity="0.5"/>
      
      <!-- Page content -->
      <rect x="12" y="22" width="24" height="3" rx="1" fill="#9f67ef" opacity="0.8"/>
      <rect x="12" y="27" width="16" height="2" rx="1" fill="#cfb3f7" opacity="0.6"/>
      <rect x="12" y="31" width="20" height="2" rx="1" fill="#cfb3f7" opacity="0.4"/>
      
      <!-- CTA button -->
      <rect x="28" y="26" width="8" height="4" rx="2" fill="#6531C7" opacity="0.9"/>
      
      <!-- Conversion funnel -->
      <path d="M42 16 L46 20 L42 24 L42 20 Z" fill="#9f67ef" opacity="0.7"/>
      <circle cx="44" cy="20" r="1" fill="#cfb3f7"/>
    </svg>
  </div>
</template>

<script setup lang="ts">
</script>