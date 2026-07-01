<template>
  <button @click="handleAdd"
    class="flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-medium transition-all"
    :class="variant === 'solid'
      ? 'bg-worldcup-500 text-white hover:bg-worldcup-600 hover:shadow-lg hover:shadow-worldcup-500/20'
      : 'bg-white/5 text-[#a2a1e0] hover:bg-white/10 border border-white/5'">
    <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/>
    </svg>
    <span>{{ label || t('match.addToCalendar') }}</span>
  </button>
</template>

<script setup lang="ts">
import { useCalendar } from '~/composables/useCalendar'
import { useToast } from '~/composables/useToast'

const props = defineProps<{
  homeTeam: string
  awayTeam: string
  kickoffAtUtc: string
  stadium?: string
  city?: string
  watchUrl?: string
  stage?: string
  label?: string
  variant?: 'solid' | 'ghost'
  matches?: Array<{
    homeTeam: string
    awayTeam: string
    kickoffAtUtc: string
    stadium?: string
    city?: string
    stage?: string
  }>
}>()

const { t } = useI18n()
const { addSingleMatchToCalendar, addAllTeamMatchesToCalendar } = useCalendar()
const { success } = useToast()

function handleAdd() {
  if (props.matches) {
    addAllTeamMatchesToCalendar(props.homeTeam, props.matches)
  } else {
    addSingleMatchToCalendar({
      homeTeam: props.homeTeam,
      awayTeam: props.awayTeam,
      kickoffAtUtc: props.kickoffAtUtc,
      stadium: props.stadium,
      city: props.city,
      watchUrl: props.watchUrl,
      stage: props.stage
    })
  }
  success(t('toast.calendarDownloaded'))
}
</script>
