<template>
  <div class="relative flex justify-center items-center"
       :style="{ minHeight: `${rounds * 80 + 40}px` }">
    <div class="flex gap-6 sm:gap-8 overflow-x-auto pb-4">
      <div v-for="(roundMatches, roundIdx) in groupedMatches" :key="roundIdx" class="flex flex-col gap-4">
        <div class="text-[10px] uppercase tracking-wider text-[#a2a1e0] font-semibold text-center mb-2">
          {{ roundLabels[roundIdx] }}
        </div>
        <div v-for="(match, matchIdx) in roundMatches" :key="match.id"
             class="glass rounded-xl p-3 min-w-[180px] sm:min-w-[220px] transition-all hover:bg-white/10 cursor-pointer"
             :style="{ marginTop: getMarginTop(roundIdx, matchIdx) }"
             @click="handleMatchClick(match)">
          <div class="flex items-center justify-between gap-2 mb-1.5">
            <div class="flex items-center gap-1.5 min-w-0 flex-1">
              <img v-if="match.homeTeamCode" :src="getTeamFlag(match.homeTeamCode)" class="w-4 h-4 rounded-full object-cover flex-shrink-0" />
              <span v-else class="w-4 h-4 rounded-full bg-white/10 flex-shrink-0"></span>
              <span class="text-xs truncate">{{ match.homeTeamCode ? getTeamName(match.homeTeamCode) : match.homeLabel }}</span>
            </div>
            <span class="text-xs font-bold tabular-nums">{{ match.homeScore !== null ? match.homeScore : '-' }}</span>
          </div>
          <div class="flex items-center justify-between gap-2">
            <div class="flex items-center gap-1.5 min-w-0 flex-1">
              <img v-if="match.awayTeamCode" :src="getTeamFlag(match.awayTeamCode)" class="w-4 h-4 rounded-full object-cover flex-shrink-0" />
              <span v-else class="w-4 h-4 rounded-full bg-white/10 flex-shrink-0"></span>
              <span class="text-xs truncate">{{ match.awayTeamCode ? getTeamName(match.awayTeamCode) : match.awayLabel }}</span>
            </div>
            <span class="text-xs font-bold tabular-nums">{{ match.awayScore !== null ? match.awayScore : '-' }}</span>
          </div>
          <div v-if="match.kickoffAtUtc" class="mt-1.5 text-[10px] text-[#a2a1e0]">{{ formatTime(match.kickoffAtUtc) }}</div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { BracketMatch, Stage } from '~/services/types'
import { useWorldCupStore } from '~/stores/worldCup'
import { useTimezone } from '~/composables/useTimezone'
import { useRouter } from 'vue-router'
import { getTeamName } from '~/services/worldCupService'

const props = defineProps<{
  matches: BracketMatch[]
}>()

const { t, locale } = useI18n()
const store = useWorldCupStore()
const { formatUserTime } = useTimezone()
const router = useRouter()

const roundOrder: Stage[] = ['round_of_32', 'round_of_16', 'quarter_final', 'semi_final', 'third_place', 'final']
const roundLabels = [t('bracket.round32'), t('bracket.round16'), t('bracket.quarterFinals'), t('bracket.semiFinals'), t('bracket.thirdPlace'), t('bracket.final')]

const groupedMatches = computed(() => {
  return roundOrder.map(round => props.matches.filter(m => m.round === round).sort((a, b) => a.matchIndex - b.matchIndex))
})

const rounds = computed(() => groupedMatches.value.filter(r => r.length > 0).length)

function getTeamFlag(code: string): string {
  return store.getTeamByCode(code)?.flagUrl || ''
}

function getTeamDisplayName(code: string): string {
  const team = store.getTeamByCode(code)
  return getTeamName(team, locale.value) || code
}

function formatTime(utc: string): string {
  return formatUserTime(utc)
}

function getMarginTop(roundIdx: number, matchIdx: number): string {
  if (roundIdx === 0) return '0'
  const prevCount = groupedMatches.value[roundIdx - 1]?.length || 0
  const currentCount = groupedMatches.value[roundIdx]?.length || 0
  if (currentCount === 0) return '0'
  const ratio = prevCount / currentCount
  if (ratio <= 1) return `${matchIdx * 20}px`
  return `${matchIdx * 40}px`
}

function handleMatchClick(match: BracketMatch) {
  if (match.id && match.homeTeamCode && match.awayTeamCode) {
    router.push(`/matches/${match.id}`)
  }
}
</script>
