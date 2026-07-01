<template>
  <div class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold"
    :class="statusClasses">
    <span v-if="status === 'live'" class="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse"></span>
    {{ label }}
  </div>
</template>

<script setup lang="ts">
import type { MatchStatus } from '~/services/types'

const props = defineProps<{ status: MatchStatus }>()
const { t } = useI18n()

const statusClasses = computed(() => {
  const map: Record<MatchStatus, string> = {
    'upcoming': 'bg-blue-500/10 text-blue-400 border border-blue-500/20',
    'live': 'bg-red-500/15 text-red-400 border border-red-500/30',
    'finished': 'bg-green-500/10 text-green-400 border border-green-500/20',
    'postponed': 'bg-yellow-500/10 text-yellow-400 border border-yellow-500/20',
    'cancelled': 'bg-white/5 text-[#a2a1e0] border border-white/10',
    'suspended': 'bg-yellow-500/10 text-yellow-400 border border-yellow-500/20',
  }
  return map[props.status] || 'bg-white/5 text-[#a2a1e0]'
})

const label = computed(() => {
  const map: Record<MatchStatus, string> = {
    'upcoming': t('match.upcoming'),
    'live': t('match.live'),
    'finished': t('match.finished'),
    'postponed': t('match.postponed'),
    'cancelled': t('match.cancelled'),
    'suspended': t('match.suspended'),
  }
  return map[props.status] || props.status
})
</script>
