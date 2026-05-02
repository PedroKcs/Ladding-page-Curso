<template>
  <div class="w-full h-full bg-gradient-to-br from-secondary-600 to-secondary-700 rounded-2xl p-6 border border-primary-500/20 animate-fadeIn">
    <!-- Header -->
    <div class="flex items-center justify-between mb-8 animate-slideInDown" style="animation-delay: 0.1s">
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
    <div class="grid grid-cols-3 gap-4 mb-8 animate-slideInLeft" style="animation-delay: 0.2s">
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
      <div class="bg-primary-500/10 border-2 border-dashed border-primary-400/50 rounded-lg p-4 flex items-center justify-center animate-slideInRight" style="animation-delay: 0.3s">
        <div class="text-center">
          <div class="w-12 h-12 bg-primary-500/20 rounded-lg mx-auto mb-2"></div>
          <div class="w-20 h-1 bg-primary-400/30 rounded-full mx-auto"></div>
        </div>
      </div>
    </div>

    <!-- Cards Grid -->
    <div class="grid grid-cols-3 gap-4">
      <div class="bg-secondary-600/50 border border-primary-500/10 rounded-xl p-4 h-24 flex flex-col justify-between animate-slideInUp" style="animation-delay: 0.4s">
        <div class="w-8 h-8 bg-primary-500/20 rounded-lg"></div>
        <div class="space-y-2">
          <div class="w-16 h-2 bg-secondary-500 rounded-full"></div>
          <div class="w-12 h-1 bg-secondary-500/50 rounded-full"></div>
        </div>
      </div>

      <div class="bg-secondary-600/50 border border-primary-500/10 rounded-xl p-4 h-24 flex flex-col justify-between animate-slideInUp" style="animation-delay: 0.5s">
        <div class="w-8 h-8 bg-primary-500/20 rounded-lg"></div>
        <div class="space-y-2">
          <div class="w-16 h-2 bg-secondary-500 rounded-full"></div>
          <div class="w-12 h-1 bg-secondary-500/50 rounded-full"></div>
        </div>
      </div>

      <div class="bg-secondary-600/50 border border-primary-500/10 rounded-xl p-4 h-24 flex flex-col justify-between animate-slideInUp" style="animation-delay: 0.6s">
        <div class="w-8 h-8 bg-primary-500/20 rounded-lg"></div>
        <div class="space-y-2">
          <div class="w-16 h-2 bg-secondary-500 rounded-full"></div>
          <div class="w-12 h-1 bg-secondary-500/50 rounded-full"></div>
        </div>
      </div>
    </div>

    <!-- Accent Line -->
    <div class="mt-6 h-1 bg-gradient-to-r from-primary-500/50 via-primary-400/30 to-transparent rounded-full animate-slideInUp" style="animation-delay: 0.7s"></div>
  </div>
</template>

<script setup lang="ts">
// Componente visual que representa uma interface de aplicativo
</script>

<style scoped>
@keyframes fadeIn {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

@keyframes slideInDown {
  from {
    opacity: 0;
    transform: translateY(-20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes slideInLeft {
  from {
    opacity: 0;
    transform: translateX(-20px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

@keyframes slideInRight {
  from {
    opacity: 0;
    transform: translateX(20px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

@keyframes slideInUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.animate-fadeIn {
  animation: fadeIn 0.6s ease-out forwards;
}

.animate-slideInDown {
  animation: slideInDown 0.5s ease-out forwards;
  opacity: 0;
}

.animate-slideInLeft {
  animation: slideInLeft 0.5s ease-out forwards;
  opacity: 0;
}

.animate-slideInRight {
  animation: slideInRight 0.5s ease-out forwards;
  opacity: 0;
}

.animate-slideInUp {
  animation: slideInUp 0.5s ease-out forwards;
  opacity: 0;
}
</style>
