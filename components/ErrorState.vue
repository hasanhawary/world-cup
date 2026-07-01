<template>
  <div class="text-center py-12">
    <div class="w-16 h-16 mx-auto mb-4 rounded-full bg-red-500/10 flex items-center justify-center">
      <svg class="w-8 h-8 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z"/>
      </svg>
    </div>
    <h3 class="text-lg font-semibold text-white mb-1">{{ title || t('errors.dataFailed') }}</h3>
    <p class="text-sm text-[#a2a1e0] mb-4">{{ message }}</p>
    <button v-if="retry" @click="retry" class="px-4 py-2 rounded-xl text-sm font-medium bg-worldcup-500 text-white hover:bg-worldcup-600 transition-colors">
      {{ t('actions.tryAgain') }}
    </button>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  title?: string
  message?: string
  retry?: () => void
}>()
const { t } = useI18n()
</script>
