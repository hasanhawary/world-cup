<template>
  <NuxtLink :to="`/teams/${team.slug}`" class="glass rounded-2xl p-5 card-hover group block">
    <div class="flex items-center gap-4">
      <img :src="team.flagUrl" :alt="teamName(team)" class="w-12 h-12 sm:w-14 sm:h-14 rounded-full object-cover flag-shadow" />
      <div class="flex-1 min-w-0">
        <h3 class="text-base font-bold text-white group-hover:text-worldcup-400 transition-colors truncate">{{ teamName(team) }}</h3>
        <div class="flex items-center gap-2 text-xs text-[#a2a1e0] mt-0.5">
          <span>{{ t('groups.group') }} {{ team.group }}</span>
          <span>&middot;</span>
          <span>{{ team.continent }}</span>
          <span v-if="team.fifaRanking" class="ml-auto">{{ t('teams.fifaRanking') }} #{{ team.fifaRanking }}</span>
        </div>
      </div>
      <svg class="w-4 h-4 text-[#a2a1e0] group-hover:text-worldcup-400 transition-colors flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/>
      </svg>
    </div>
  </NuxtLink>
</template>

<script setup lang="ts">
import type { Team } from '~/services/types'
import { getTeamName } from '~/services/worldCupService'

const props = defineProps<{ team: Team }>()
const { t, locale } = useI18n()
const teamName = (team: Team) => getTeamName(team, locale.value)
</script>
