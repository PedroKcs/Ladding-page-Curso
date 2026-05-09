<template>
  <div class="w-full h-full flex items-center justify-center">
    <svg viewBox="0 0 48 48" class="w-8 h-8">
      <!-- Background glow -->
      <defs>
        <filter id="glow-membership">
          <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
          <feMerge> 
            <feMergeNode in="coloredBlur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
      </defs>
      
      <!-- Lock body -->
      <rect x="16" y="20" width="16" height="16" rx="3" fill="#6531C7" opacity="0.8" filter="url(#glow-membership)"/>
      
      <!-- Lock shackle -->
      <path d="M20 20 L20 16 Q20 12 24 12 Q28 12 28 16 L28 20" 
            stroke="#9f67ef" 
            stroke-width="3" 
            fill="none" 
            opacity="0.9"/>
      
      <!-- Keyhole -->
      <circle cx="24" cy="26" r="2" fill="#cfb3f7" opacity="0.9"/>
      <rect x="23" y="28" width="2" height="4" rx="1" fill="#cfb3f7" opacity="0.9"/>
      
      <!-- Security elements -->
      <rect x="12" y="14" width="2" height="2" rx="1" fill="#9f67ef" opacity="0.6"/>
      <rect x="34" y="14" width="2" height="2" rx="1" fill="#9f67ef" opacity="0.6"/>
      <rect x="12" y="32" width="2" height="2" rx="1" fill="#cfb3f7" opacity="0.7"/>
      <rect x="34" y="32" width="2" height="2" rx="1" fill="#cfb3f7" opacity="0.7"/>
      
      <!-- Access lines -->
      <path d="M8 24 L12 24 M36 24 L40 24" stroke="#9f67ef" stroke-width="2" opacity="0.5"/>
    </svg>
  </div>
</template>

<script setup lang="ts">
</script>