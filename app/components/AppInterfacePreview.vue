<template>
  <div class="w-full h-full bg-gradient-to-br from-secondary-600 to-secondary-700 rounded-2xl p-6 border border-primary-500/20">
    <!-- Header -->
    <div class="flex items-center justify-between mb-8">
      <div class="flex items-center gap-3">
        <div class="w-8 h-8 rounded-lg bg-primary-500/30 flex items-center justify-center">
          <div class="w-4 h-4 bg-primary-400 rounded-sm"></div>
        </div>
        <div class="w-24 h-2 bg-secondary-500 rounded-full"></div>
      </div>
      <div class="flex gap-2">
        <div class="w-3 h-3 bg-secondary-500 rounded-full"></div>
        <div class="w-3 h-3 bg-secondary-500 rounded-full"></div>
        <div class="w-3 h-3 bg-secondary-500 rounded-full"></div>
      </div>
    </div>

    <!-- Content Section -->
    <div class="grid grid-cols-3 gap-4 mb-8">
      <!-- Left Content -->
      <div class="col-span-2">
        <div class="w-32 h-3 bg-secondary-500 rounded-full mb-3"></div>
        <div class="w-full h-2 bg-secondary-500/60 rounded-full mb-2"></div>
        <div class="w-full h-2 bg-secondary-500/60 rounded-full mb-4"></div>
        <div class="flex gap-2">
          <div class="w-16 h-2 bg-secondary-500/40 rounded-full"></div>
          <div class="w-16 h-2 bg-secondary-500/40 rounded-full"></div>
        </div>
      </div>

      <!-- Right Highlight Box -->
      <div class="bg-primary-500/10 border-2 border-dashed border-primary-400/50 rounded-lg p-4 flex items-center justify-center">
        <div class="text-center">
          <div class="w-12 h-12 bg-primary-500/20 rounded-lg mx-auto mb-2"></div>
          <div class="w-20 h-1 bg-primary-400/30 rounded-full mx-auto"></div>
        </div>
      </div>
    </div>

    <!-- Cards Grid -->
    <div class="grid grid-cols-3 gap-4">
      <div class="bg-secondary-600/50 border border-primary-500/10 rounded-xl p-4 h-24 flex flex-col justify-between">
        <div class="w-8 h-8 bg-primary-500/20 rounded-lg"></div>
        <div class="space-y-2">
          <div class="w-16 h-2 bg-secondary-500 rounded-full"></div>
          <div class="w-12 h-1 bg-secondary-500/50 rounded-full"></div>
        </div>
      </div>

      <div class="bg-secondary-600/50 border border-primary-500/10 rounded-xl p-4 h-24 flex flex-col justify-between">
        <div class="w-8 h-8 bg-primary-500/20 rounded-lg"></div>
        <div class="space-y-2">
          <div class="w-16 h-2 bg-secondary-500 rounded-full"></div>
          <div class="w-12 h-1 bg-secondary-500/50 rounded-full"></div>
        </div>
      </div>

      <div class="bg-secondary-600/50 border border-primary-500/10 rounded-xl p-4 h-24 flex flex-col justify-between">
        <div class="w-8 h-8 bg-primary-500/20 rounded-lg"></div>
        <div class="space-y-2">
          <div class="w-16 h-2 bg-secondary-500 rounded-full"></div>
          <div class="w-12 h-1 bg-secondary-500/50 rounded-full"></div>
        </div>
      </div>
    </div>

    <!-- Accent Line -->
    <div class="mt-6 h-1 bg-gradient-to-r from-primary-500/50 via-primary-400/30 to-transparent rounded-full"></div>
  </div>
</template>

<script setup lang="ts">
// Componente visual que representa uma interface de aplicativo
</script>
