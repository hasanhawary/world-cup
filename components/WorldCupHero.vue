<template>
  <div class="relative overflow-hidden hero-gradient">
    <div class="absolute inset-0 bg-grid opacity-30"></div>
    <div class="absolute top-20 left-10 w-72 h-72 bg-worldcup-500/10 rounded-full blur-3xl animate-float"></div>
    <div class="absolute bottom-10 right-10 w-96 h-96 bg-gold-500/5 rounded-full blur-3xl animate-float" style="animation-delay: -3s;"></div>

    <div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
      <div class="text-center mb-8">
        <div class="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-medium text-[#a2a1e0] mb-6">
          <span class="w-2 h-2 rounded-full bg-gold-500 animate-pulse"></span>
          {{ t('hero.worldCup2026') }}
        </div>
        <h1 class="text-4xl md:text-6xl lg:text-7xl font-black tracking-tight mb-4">
          <span class="gradient-text">{{ title }}</span>
        </h1>
        <p class="text-lg md:text-xl text-[#a2a1e0] max-w-2xl mx-auto">
          {{ subtitle }}
        </p>
      </div>

      <div class="flex flex-wrap justify-center gap-3 mt-8">
        <slot name="actions" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  title: string
  subtitle?: string
}>()
const { t } = useI18n()
</script>
