<template>
  <div class="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wider"
    :class="stageClasses">
    {{ label }}
  </div>
</template>

<script setup lang="ts">
import type { Stage } from '~/services/types'

const props = defineProps<{ stage: Stage }>()
const { t } = useI18n()

const stageClasses = computed(() => {
  const map: Record<Stage, string> = {
    'group': 'bg-blue-500/10 text-blue-400 border border-blue-500/20',
    'round_of_32': 'bg-green-500/10 text-green-400 border border-green-500/20',
    'round_of_16': 'bg-teal-500/10 text-teal-400 border border-teal-500/20',
    'quarter_final': 'bg-purple-500/10 text-purple-400 border border-purple-500/20',
    'semi_final': 'bg-pink-500/10 text-pink-400 border border-pink-500/20',
    'third_place': 'bg-orange-500/10 text-orange-400 border border-orange-500/20',
    'final': 'bg-gold-500/20 text-gold-400 border border-gold-500/30',
  }
  return map[props.stage] || 'bg-white/5 text-[#a2a1e0]'
})

const label = computed(() => {
  const map: Record<Stage, string> = {
    'group': t('match.groupStage'),
    'round_of_32': t('match.round32'),
    'round_of_16': t('match.round16'),
    'quarter_final': t('match.quarterFinal'),
    'semi_final': t('match.semiFinal'),
    'third_place': t('match.thirdPlace'),
    'final': t('match.final'),
  }
  return map[props.stage] || props.stage
})
</script>
