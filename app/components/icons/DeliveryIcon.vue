<template>
  <div class="w-full h-full flex items-center justify-center">
    <svg viewBox="0 0 48 48" class="w-8 h-8">
      <!-- Background glow -->
      <defs>
        <filter id="glow-delivery">
          <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
          <feMerge> 
            <feMergeNode in="coloredBlur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
      </defs>
      
      <!-- Truck body -->
      <rect x="8" y="18" width="20" height="12" rx="2" fill="#6531C7" opacity="0.8" filter="url(#glow-delivery)"/>
      <rect x="28" y="22" width="8" height="8" rx="1" fill="#9f67ef" opacity="0.7"/>
      
      <!-- Wheels -->
      <circle cx="16" cy="34" r="3" fill="none" stroke="#cfb3f7" stroke-width="2" opacity="0.9"/>
      <circle cx="32" cy="34" r="3" fill="none" stroke="#cfb3f7" stroke-width="2" opacity="0.9"/>
      <circle cx="16" cy="34" r="1.5" fill="#6531C7"/>
      <circle cx="32" cy="34" r="1.5" fill="#6531C7"/>
      
      <!-- Package -->
      <rect x="12" y="14" width="6" height="6" rx="1" fill="#9f67ef" opacity="0.6"/>
      <path d="M12 17 L18 17 M15 14 L15 20" stroke="#cfb3f7" stroke-width="1.5" opacity="0.8"/>
      
      <!-- Speed lines -->
      <path d="M4 16 L8 16 M4 20 L6 20 M4 24 L7 24" stroke="#9f67ef" stroke-width="2" opacity="0.5"/>
    </svg>
  </div>
</template>

<script setup lang="ts">
</script>