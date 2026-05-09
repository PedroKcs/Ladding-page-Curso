<template>
  <div class="w-full h-full flex items-center justify-center">
    <svg viewBox="0 0 48 48" class="w-8 h-8">
      <!-- Background glow -->
      <defs>
        <filter id="glow-management">
          <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
          <feMerge> 
            <feMergeNode in="coloredBlur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
      </defs>
      
      <!-- Main shapes -->
      <rect x="8" y="12" width="32" height="24" rx="4" fill="none" stroke="#9f67ef" stroke-width="2" filter="url(#glow-management)"/>
      <rect x="12" y="16" width="8" height="4" rx="1" fill="#6531C7" opacity="0.8"/>
      <rect x="12" y="22" width="12" height="2" rx="1" fill="#9f67ef" opacity="0.6"/>
      <rect x="12" y="26" width="16" height="2" rx="1" fill="#9f67ef" opacity="0.6"/>
      <rect x="12" y="30" width="10" height="2" rx="1" fill="#9f67ef" opacity="0.6"/>
      
      <!-- Chart elements -->
      <circle cx="32" cy="20" r="2" fill="#6531C7" opacity="0.9"/>
      <circle cx="36" cy="18" r="2" fill="#9f67ef" opacity="0.7"/>
      <circle cx="32" cy="28" r="1.5" fill="#cfb3f7" opacity="0.8"/>
      <circle cx="36" cy="26" r="1.5" fill="#cfb3f7" opacity="0.8"/>
    </svg>
  </div>
</template>

<script setup lang="ts">
</script>