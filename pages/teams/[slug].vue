<template>
  <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
    <LoadingSkeleton v-if="loading" />
    <div v-else-if="!team" class="text-center py-12">
      <EmptyState :title="t('teams.notFound')" :description="t('teams.notFoundDesc')" />
    </div>
    <template v-else>
      <div class="glass rounded-2xl p-6 mb-6" :style="{ borderLeft: `4px solid ${team.color || '#0c8aff'}` }">
        <div class="flex flex-col sm:flex-row items-center gap-4">
          <img :src="team.flagUrl" :alt="teamName(team)" class="w-20 h-20 rounded-full object-cover flag-shadow" />
          <div class="text-center sm:text-left flex-1">
            <h1 class="text-2xl md:text-3xl font-black text-white">{{ teamName(team) }}</h1>
            <div class="flex flex-wrap justify-center sm:justify-start gap-2 text-xs text-[#a2a1e0] mt-1">
              <span>{{ t('groups.group') }} {{ team.group }}</span>
              <span>&middot;</span>
              <span>{{ team.continent }}</span>
              <span v-if="team.fifaRanking">&middot; {{ t('teams.fifaRanking') }}: #{{ team.fifaRanking }}</span>
              <span v-if="team.isArabCountry">&middot; {{ t('teams.arabCountry') }}</span>
            </div>
          </div>
        </div>
      </div>

      <div class="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
        <ActionCard :title="t('teams.nextMatch')" :description="nextMatch ? `${teamName(getTeam(nextMatch.homeTeamCode))} vs ${teamName(getTeam(nextMatch.awayTeamCode))}` : t('match.noUpcoming')" icon-bg="bg-worldcup-500/20" icon-color="text-worldcup-400" icon-path="M13 10V3L4 14h7v7l9-11h-7z" @click="scrollTo('matches')" />
        <ActionCard :title="t('teams.groupStandings')" :description="`${t('groups.group')} ${team.group}`" icon-bg="bg-gold-500/20" icon-color="text-gold-400" icon-path="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" @click="router.push('/groups')" />
        <ActionCard :title="t('teams.addToCalendar')" :description="t('match.addToCalendar')" icon-bg="bg-green-500/20" icon-color="text-green-400" icon-path="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" @click="addAllToCalendar" />
        <ActionCard :title="t('teams.share')" :description="t('match.share')" icon-bg="bg-purple-500/20" icon-color="text-purple-400" icon-path="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" @click="handleShare" />
      </div>

      <div id="matches" class="mb-8">
        <h2 class="text-lg font-bold text-white mb-4">{{ teamName(team) }} {{ t('nav.matches') }}</h2>
        <div v-if="sortedTeamMatches.length === 0" class="text-sm text-[#a2a1e0] text-center py-8">{{ t('teams.noMatches') }}</div>
        <div v-else class="space-y-3">
          <MatchCard v-for="m in sortedTeamMatches" :key="m.id" :match="m" :home-team="getTeam(m.homeTeamCode)" :away-team="getTeam(m.awayTeamCode)" :stadium="getStadium(m.stadiumId)" />
        </div>
      </div>

      <div v-if="teamWatchLinks.length > 0" class="mb-8">
        <h2 class="text-lg font-bold text-white mb-4">{{ t('teams.watchOfficially', { team: teamName(team) }) }}</h2>
        <OfficialWatchLinks :links="teamWatchLinks" />
      </div>
    </template>
  </div>
</template>

<script setup lang="ts">
import { useWorldCupStore } from '~/stores/worldCup'
import { useCalendar } from '~/composables/useCalendar'
import { useShare } from '~/composables/useShare'
import { useToast } from '~/composables/useToast'
import { useRouter } from 'vue-router'
import type { Team, Stadium, StreamingLink } from '~/services/types'
import { getTeamName, getStadiumField } from '~/services/worldCupService'
import * as wc from '~/services/worldCupService'

const { t, locale } = useI18n()
const store = useWorldCupStore()
const { addAllTeamMatchesToCalendar } = useCalendar()
const { copyToClipboard, getTeamShareUrl } = useShare()
const { success } = useToast()
const router = useRouter()
const route = useRoute()

const loading = ref(true)
const team = ref<Team | null>(null)

const teamMatches = computed(() => {
  if (!team.value) return []
  return store.allMatches.filter(m => m.homeTeamCode === team.value?.code || m.awayTeamCode === team.value?.code)
})

const sortedTeamMatches = computed(() => {
  return [...teamMatches.value].sort((a, b) => new Date(a.kickoffAtUtc).getTime() - new Date(b.kickoffAtUtc).getTime())
})

const nextMatch = computed(() => {
  return sortedTeamMatches.value.find(m => m.status !== 'finished') || null
})

const teamWatchLinks = computed(() => {
  const links: StreamingLink[] = []
  for (const m of teamMatches.value) {
    const matchLinks = wc.getOfficialWatchLinks(m.id)
    links.push(...matchLinks)
  }
  return Array.from(new Map(links.map(l => [l.id, l])).values())
})

function getTeam(code: string): Team | undefined { return store.getTeamByCode(code) }
function getStadium(id: string): Stadium | undefined { return store.getStadiumById(id) }
function teamName(t?: Team): string { return getTeamName(t, locale.value) }
function stadiumField(id: string, field: 'name' | 'city' | 'country'): string { return getStadiumField(getStadium(id), field, locale.value) }

function scrollTo(id: string) {
  const el = document.getElementById(id)
  if (el) el.scrollIntoView({ behavior: 'smooth' })
}

function addAllToCalendar() {
  if (!team.value) return
  const matchData = sortedTeamMatches.value.map(m => ({
    homeTeam: teamName(getTeam(m.homeTeamCode)) || m.homeTeamCode,
    awayTeam: teamName(getTeam(m.awayTeamCode)) || m.awayTeamCode,
    kickoffAtUtc: m.kickoffAtUtc,
    stadium: stadiumField(m.stadiumId, 'name'),
    city: stadiumField(m.stadiumId, 'city'),
    stage: m.stage
  }))
  addAllTeamMatchesToCalendar(teamName(team.value), matchData)
  success(t('toast.calendarDownloaded'))
}

async function handleShare() {
  if (!team.value) return
  const url = getTeamShareUrl(team.value.slug)
  await copyToClipboard(url)
  success(t('toast.linkCopied'))
}

onMounted(() => {
  const slug = route.params.slug as string
  const found = store.allTeams.find(t => t.slug === slug)
  if (found) team.value = found
  loading.value = false
})

useHead({
  title: computed(() => team.value ? `${teamName(team.value)} - ${t('app.title')}` : t('app.title'))
})
</script>
