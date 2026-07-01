<template>
  <div class="glass rounded-2xl p-6">
    <div class="flex flex-col sm:flex-row items-center gap-4 sm:gap-6">
      <div class="flex items-center gap-4 sm:gap-6">
        <div class="flex flex-col items-center gap-1">
          <img :src="homeTeam?.flagUrl" alt="" class="w-14 h-14 sm:w-20 sm:h-20 rounded-full object-cover flag-shadow" />
          <span class="text-sm sm:text-base font-bold text-white text-center">{{ teamName(homeTeam) }}</span>
        </div>
        <div class="text-center">
          <template v-if="match.status === 'finished' && match.homeScore !== null">
            <div class="text-3xl sm:text-5xl font-black text-white tabular-nums">{{ match.homeScore }} - {{ match.awayScore }}</div>
          </template>
          <template v-else>
            <div class="text-2xl sm:text-3xl font-bold text-gold-500">{{ t('match.vs') }}</div>
          </template>
        </div>
        <div class="flex flex-col items-center gap-1">
          <img :src="awayTeam?.flagUrl" alt="" class="w-14 h-14 sm:w-20 sm:h-20 rounded-full object-cover flag-shadow" />
          <span class="text-sm sm:text-base font-bold text-white text-center">{{ teamName(awayTeam) }}</span>
        </div>
      </div>
    </div>

    <div class="mt-4 flex flex-wrap justify-center gap-x-6 gap-y-2 text-xs text-[#a2a1e0]">
      <TimezoneDisplay v-if="match.status !== 'finished'" :utc="match.kickoffAtUtc" />
      <TimezoneDisplay v-if="match.status !== 'finished'" :utc="match.kickoffAtUtc" :show-egypt="true" />
      <span v-if="stadium">{{ stadiumField('name') }}, {{ stadiumField('city') }}</span>
      <StageBadge :stage="match.stage" />
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Match, Team, Stadium } from '~/services/types'
import { getTeamName, getStadiumField } from '~/services/worldCupService'

const props = defineProps<{
  match: Match
  homeTeam?: Team
  awayTeam?: Team
  stadium?: Stadium
}>()

const { t, locale } = useI18n()
const teamName = (team?: Team) => getTeamName(team, locale.value)
const stadiumField = (field: 'name' | 'city' | 'country') => getStadiumField(props.stadium, field, locale.value)
</script>
