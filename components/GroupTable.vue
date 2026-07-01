<template>
  <div class="glass rounded-2xl overflow-hidden">
    <div class="overflow-x-auto">
      <table class="w-full text-sm">
        <thead>
          <tr class="border-b border-white/5">
            <th class="text-left px-4 py-3 text-[10px] uppercase tracking-wider text-[#a2a1e0] font-semibold">{{ t('standings.pos') }}</th>
            <th class="text-left px-4 py-3 text-[10px] uppercase tracking-wider text-[#a2a1e0] font-semibold">{{ t('standings.team') }}</th>
            <th class="text-center px-2 py-3 text-[10px] uppercase tracking-wider text-[#a2a1e0] font-semibold">{{ t('standings.played') }}</th>
            <th class="text-center px-2 py-3 text-[10px] uppercase tracking-wider text-[#a2a1e0] font-semibold">{{ t('standings.won') }}</th>
            <th class="text-center px-2 py-3 text-[10px] uppercase tracking-wider text-[#a2a1e0] font-semibold">{{ t('standings.drawn') }}</th>
            <th class="text-center px-2 py-3 text-[10px] uppercase tracking-wider text-[#a2a1e0] font-semibold">{{ t('standings.lost') }}</th>
            <th class="text-center px-2 py-3 text-[10px] uppercase tracking-wider text-[#a2a1e0] font-semibold">{{ t('standings.goalsFor') }}</th>
            <th class="text-center px-2 py-3 text-[10px] uppercase tracking-wider text-[#a2a1e0] font-semibold">{{ t('standings.goalsAgainst') }}</th>
            <th class="text-center px-2 py-3 text-[10px] uppercase tracking-wider text-[#a2a1e0] font-semibold">{{ t('standings.goalDiff') }}</th>
            <th class="text-center px-3 py-3 text-[10px] uppercase tracking-wider text-[#a2a1e0] font-semibold">{{ t('standings.points') }}</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(standing, i) in standings" :key="standing.teamCode"
            class="border-b border-white/5 transition-colors hover:bg-white/5 cursor-pointer"
            :class="getRowClasses(standing)"
            @click="handleTeamClick(standing.teamCode)">
            <td class="px-4 py-3 font-bold text-xs">{{ standing.position }}</td>
            <td class="px-4 py-3">
              <div class="flex items-center gap-2">
                <img :src="getTeam(standing.teamCode)?.flagUrl" :alt="standing.teamCode" class="w-5 h-5 rounded-full object-cover flag-shadow flex-shrink-0" />
                <span class="font-medium text-sm whitespace-nowrap">{{ localizedTeamName(getTeam(standing.teamCode)) || standing.teamCode }}</span>
                <span v-if="standing.qualified" class="text-[10px] text-green-400 bg-green-500/10 px-1.5 py-0.5 rounded-full font-medium">{{ t('standings.qualifiedShort') }}</span>
                <span v-if="isFavorite(standing.teamCode)" class="w-2 h-2 rounded-full bg-gold-500" :title="t('nav.favorite')"></span>
              </div>
            </td>
            <td class="text-center px-2 py-3 font-medium">{{ standing.played }}</td>
            <td class="text-center px-2 py-3 text-green-400 font-medium">{{ standing.won }}</td>
            <td class="text-center px-2 py-3 text-yellow-400 font-medium">{{ standing.drawn }}</td>
            <td class="text-center px-2 py-3 text-red-400 font-medium">{{ standing.lost }}</td>
            <td class="text-center px-2 py-3 font-medium">{{ standing.goalsFor }}</td>
            <td class="text-center px-2 py-3 font-medium">{{ standing.goalsAgainst }}</td>
            <td class="text-center px-2 py-3 font-medium" :class="gdClass(standing.goalsDifference)">{{ standing.goalsDifference > 0 ? '+' : '' }}{{ standing.goalsDifference }}</td>
            <td class="text-center px-3 py-3 font-black text-base">{{ standing.points }}</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Standing, Team } from '~/services/types'
import { useWorldCupStore } from '~/stores/worldCup'
import { useRouter } from 'vue-router'
import { getTeamName } from '~/services/worldCupService'

const props = defineProps<{
  standings: Standing[]
  highlightTeam?: string
}>()

const { t, locale } = useI18n()
const store = useWorldCupStore()
const router = useRouter()

function getTeam(code: string): Team | undefined {
  return store.getTeamByCode(code)
}

function localizedTeamName(team: Team | undefined): string {
  return getTeamName(team, locale.value)
}

function isFavorite(code: string): boolean {
  return store.favoriteCountry.code === code
}

function getRowClasses(standing: Standing): string {
  const classes = []
  if (props.highlightTeam && standing.teamCode === props.highlightTeam) classes.push('bg-worldcup-500/10')
  if (isFavorite(standing.teamCode)) classes.push('bg-gold-500/5')
  return classes.join(' ')
}

function gdClass(gd: number): string {
  if (gd > 0) return 'text-green-400'
  if (gd < 0) return 'text-red-400'
  return ''
}

function handleTeamClick(code: string) {
  const team = getTeam(code)
  if (team) router.push(`/teams/${team.slug}`)
}
</script>
