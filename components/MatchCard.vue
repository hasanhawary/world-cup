<template>
  <div class="glass rounded-2xl p-4 sm:p-6 match-card cursor-pointer" @click="handleClick">
    <div class="flex items-center justify-between mb-3">
      <StageBadge :stage="match.stage" />
      <StatusBadge :status="match.status" />
    </div>

    <div class="flex items-center justify-between gap-3">
      <div class="flex flex-col items-center gap-1.5 flex-1 min-w-0">
        <img :src="homeTeam?.flagUrl" :alt="teamName(homeTeam)" class="w-10 h-10 sm:w-12 sm:h-12 rounded-full object-cover flag-shadow" />
        <span class="text-xs sm:text-sm font-medium text-center truncate w-full">{{ teamName(homeTeam) }}</span>
      </div>

      <div class="flex flex-col items-center gap-1 px-2">
        <template v-if="match.status === 'finished' && match.homeScore !== null">
          <div class="text-2xl sm:text-3xl font-black text-white">
            {{ match.homeScore }} - {{ match.awayScore }}
          </div>
        </template>
        <template v-else>
          <div class="text-lg sm:text-xl font-bold text-gold-500">{{ t('match.vs') }}</div>
        </template>
        <div class="text-[10px] sm:text-xs text-[#a2a1e0] text-center">
          <div v-if="match.status !== 'finished'">
            <div>{{ userTime }}</div>
            <div class="text-[10px] opacity-60">{{ tzLabel }}</div>
          </div>
          <div v-else-if="stadium">
            {{ stadiumField('name') }}
          </div>
        </div>
      </div>

      <div class="flex flex-col items-center gap-1.5 flex-1 min-w-0">
        <img :src="awayTeam?.flagUrl" :alt="teamName(awayTeam)" class="w-10 h-10 sm:w-12 sm:h-12 rounded-full object-cover flag-shadow" />
        <span class="text-xs sm:text-sm font-medium text-center truncate w-full">{{ teamName(awayTeam) }}</span>
      </div>
    </div>

    <div class="mt-3 pt-3 border-t border-white/5 flex items-center justify-between text-[10px] sm:text-xs text-[#a2a1e0]">
      <span>{{ match.group ? `${t('groups.group')} ${match.group}` : match.stageLabel || '' }}</span>
      <span v-if="stadium">{{ stadiumField('city') }}, {{ stadiumField('country') }}</span>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Match, Team, Stadium } from '~/services/types'
import { useTimezone } from '~/composables/useTimezone'
import { useRouter } from 'vue-router'
import { getTeamName, getStadiumField } from '~/services/worldCupService'

const props = defineProps<{
  match: Match
  homeTeam?: Team
  awayTeam?: Team
  stadium?: Stadium
  showTimezone?: 'user' | 'egypt'
}>()

const { t, locale } = useI18n()
const { formatUserTime, formatEgyptTime, getUserTimezone } = useTimezone()
const router = useRouter()

const userTime = computed(() => {
  if (props.showTimezone === 'egypt') {
    return formatEgyptTime(props.match.kickoffAtUtc)
  }
  return formatUserTime(props.match.kickoffAtUtc)
})

const tzLabel = computed(() => {
  if (props.showTimezone === 'egypt') return t('match.egyptTime')
  return getUserTimezone()
})

function teamName(team: Team | undefined): string {
  return getTeamName(team, locale.value)
}

function stadiumField(field: 'name' | 'city' | 'country'): string {
  return getStadiumField(props.stadium, field, locale.value)
}

function handleClick() {
  router.push(`/matches/${props.match.id}`)
}
</script>
