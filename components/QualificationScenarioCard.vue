<template>
  <div class="glass rounded-2xl p-4">
    <h4 class="text-sm font-semibold text-white mb-3">{{ t('qualification.title') }}</h4>
    <div v-if="scenarios.length === 0" class="text-xs text-[#a2a1e0]">
      {{ t('qualification.unavailable') }}
    </div>
    <div v-else class="space-y-2">
      <div v-for="(s, i) in scenarios" :key="i"
        class="flex items-start gap-2 p-2 rounded-lg"
        :class="s.type === 'qualified' ? 'bg-green-500/5' : s.type === 'eliminated' ? 'bg-red-500/5' : 'bg-blue-500/5'">
        <div class="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 text-xs"
          :class="s.type === 'qualified' ? 'bg-green-500/20 text-green-400' : s.type === 'eliminated' ? 'bg-red-500/20 text-red-400' : 'bg-blue-500/20 text-blue-400'">
          {{ s.type === 'qualified' ? '✓' : s.type === 'eliminated' ? '✗' : '?' }}
        </div>
        <div class="text-xs text-[#a2a1e0]">{{ s.text }}</div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  scenarios: Array<{ type: 'qualified' | 'eliminated' | 'possible'; text: string }>
}>()
const { t } = useI18n()
</script>
