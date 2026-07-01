<template>
  <div class="match-center">
    <div class="match-header-bar">
      <NuxtLink to="/matches" class="back-link">{{ t('match.backToMatches') }}</NuxtLink>
      <div class="header-actions">
        <button type="button" class="refresh-btn" :class="{ spinning: refreshLoading }" :disabled="refreshLoading || refreshCooldown > 0" @click="manualRefresh" :title="refreshCooldown > 0 ? `${t('actions.wait')} ${refreshCooldown}s` : t('actions.refresh')">
          <span class="refresh-icon">⟳</span>
          <span v-if="refreshCooldown > 0" class="cooldown-badge">{{ refreshCooldown }}s</span>
        </button>
        <FavoriteButton :id="matchId" type="match" :label="t('favorites.match')" />
        <ShareButton :url="`/matches/${matchId}`" :title="shareTitle" :label="t('match.shareMatch')" />
        <AddToCalendarButton v-if="isUpcoming" :home-team="teamName(homeTeam)" :away-team="teamName(awayTeam)" :kickoff-at-utc="match.kickoffAtUtc" :stadium="stadiumField('name')" :city="stadiumField('city')" :stage="match.stage" :label="t('match.addToCalendar')" variant="solid" />
      </div>
    </div>

    <LoadingSkeleton v-if="initialLoading" />
    <div v-else-if="!match" class="empty-detail">
      <ErrorState :message="t('match.matchNotFound')" :retry="loadDetails" />
    </div>
    <template v-else>
      <div class="scoreboard-hero">
        <div class="team-col home">
          <img v-if="homeTeam?.flagUrl" :src="homeTeam.flagUrl" :alt="teamName(homeTeam)" class="team-crest" />
          <span v-else class="team-crest-fallback">{{ teamName(homeTeam)?.charAt(0) }}</span>
          <h1 class="team-name">{{ teamName(homeTeam) || t('match.tbd') }}</h1>
          <span v-if="homePosition != null" class="group-pos">{{ t('standings.pos') }} {{ homePosition }}</span>
        </div>
        <div class="score-col">
          <MatchStatusBadge :status="match.status" />
          <div class="score-main">{{ scoreDisplay }}</div>
          <div v-if="halfScore" class="score-half">{{ t('match.htScore', { home: halfScore.home, away: halfScore.away }) }}</div>
          <div v-if="penScore" class="score-pen">{{ t('match.penaltyScore', { home: penScore.home, away: penScore.away }) }}</div>
          <div v-if="match.status === 'live' && minute" class="live-minute">{{ t('match.minute', { minute }) }}</div>
          <div class="kickoff-info">
            <div class="tz-row">{{ localKickoff }}</div>
            <div class="tz-row cairo">{{ t('times.egypt') }}: {{ egyptKickoff }}</div>
          </div>
          <div v-if="isUpcoming" class="countdown-section">
            <CountdownTimer :target-utc="match.kickoffAtUtc" />
          </div>
        </div>
        <div class="team-col away">
          <img v-if="awayTeam?.flagUrl" :src="awayTeam.flagUrl" :alt="teamName(awayTeam)" class="team-crest" />
          <span v-else class="team-crest-fallback">{{ teamName(awayTeam)?.charAt(0) }}</span>
          <h1 class="team-name">{{ teamName(awayTeam) || t('match.tbd') }}</h1>
          <span v-if="awayPosition != null" class="group-pos">{{ t('standings.pos') }} {{ awayPosition }}</span>
        </div>
      </div>

      <div v-if="match.status === 'live' || match.status === 'finished'" class="detail-grid">
        <div v-if="capabilities.hasScoreBreakdown" class="panel">
          <h2>{{ t('match.scoreBreakdown') }}</h2>
          <div class="score-table">
            <div class="score-row header">
              <span></span><span>{{ teamName(homeTeam) }}</span><span>{{ teamName(awayTeam) }}</span>
            </div>
            <div class="score-row">
              <span>{{ t('match.fullTime') }}</span><span>{{ match.homeScore ?? 0 }}</span><span>{{ match.awayScore ?? 0 }}</span>
            </div>
            <div v-if="halfScore" class="score-row">
              <span>{{ t('match.halfTime') }}</span><span>{{ halfScore.home }}</span><span>{{ halfScore.away }}</span>
            </div>
            <div v-if="match.homeExtraScore != null" class="score-row">
              <span>{{ t('match.extraTime') }}</span><span>{{ match.homeExtraScore }}</span><span>{{ match.awayExtraScore }}</span>
            </div>
            <div v-if="penScore" class="score-row">
              <span>{{ t('match.penalties') }}</span><span>{{ penScore.home }}</span><span>{{ penScore.away }}</span>
            </div>
          </div>
        </div>
        <div class="panel">
          <h2>{{ t('match.matchInformation') }}</h2>
          <dl>
            <div v-if="match.stage"><dt>{{ t('match.stage') }}</dt><dd>{{ match.group ? `${t('groups.group')} ${match.group}` : t(`stage.${match.stage}`) }}</dd></div>
            <div v-if="match.matchday != null"><dt>{{ t('match.matchday') }}</dt><dd>{{ match.matchday }}</dd></div>
            <div v-if="match.refereeName"><dt>{{ t('match.referee') }}</dt><dd>{{ match.refereeName }}</dd></div>
            <div v-if="match.attendance != null"><dt>{{ t('match.attendance') }}</dt><dd>{{ match.attendance.toLocaleString(locale) }}</dd></div>
            <div v-if="match.competitionName"><dt>{{ t('match.competition') }}</dt><dd>{{ match.competitionName }}</dd></div>
            <div v-if="match.lastUpdated"><dt>{{ t('dataState.lastUpdated') }}</dt><dd>{{ relativeTime(match.lastUpdated) }}</dd></div>
            <div v-if="match.status === 'finished'"><dt>{{ t('match.result') }}</dt><dd>{{ match.homeScore != null ? `${teamName(homeTeam)} ${match.homeScore} - ${match.awayScore} ${teamName(awayTeam)}` : t('match.tbd') }}</dd></div>
          </dl>
        </div>
      </div>

      <div class="detail-grid">
        <div v-if="groupStandings.length" class="panel">
          <h2>{{ t('groups.group') }} {{ match.group }} {{ t('standings.title') }}</h2>
          <GroupTable :standings="groupStandings" :highlight-team="match.homeTeamCode" />
        </div>
        <div v-if="teamContexts.length" class="panel">
          <h2>{{ t('match.teamContext') }}</h2>
          <div v-for="ctx in teamContexts" :key="ctx.code" class="team-context-card">
            <div class="tc-header">
              <img :src="ctx.flagUrl" :alt="ctx.name" class="tc-flag" />
              <strong>{{ ctx.name }}</strong>
            </div>
            <div class="tc-grid">
              <div v-if="ctx.prevMatch" class="tc-item">
                <span class="tc-label">{{ t('match.previousMatch') }}</span>
                <NuxtLink :to="`/matches/${ctx.prevMatch.id}`" class="tc-value">{{ ctx.prevMatch.homeTeamCode }} {{ ctx.prevMatch.homeScore ?? '-' }} - {{ ctx.prevMatch.awayScore ?? '-' }} {{ ctx.prevMatch.awayTeamCode }}</NuxtLink>
              </div>
              <div v-if="ctx.nextMatch" class="tc-item">
                <span class="tc-label">{{ t('match.nextMatch') }}</span>
                <NuxtLink :to="`/matches/${ctx.nextMatch.id}`" class="tc-value">{{ ctx.nextMatch.homeTeamCode }} vs {{ ctx.nextMatch.awayTeamCode }}</NuxtLink>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div v-if="capabilities.hasEvents && events.length" class="panel">
        <h2>{{ t('match.matchTimeline') }}</h2>
        <div class="event-list">
          <div v-for="event in events" :key="event.id" class="event-row">
            <strong>{{ event.minute }}'</strong>
            <span>{{ event.playerName }}</span>
            <small>{{ event.additionalInfo || event.type }}</small>
          </div>
        </div>
      </div>

      <div v-if="capabilities.hasStatistics && stats.length" class="panel">
        <h2>{{ t('match.matchStatistics') }}</h2>
        <div class="stat-list">
          <div v-for="stat in stats" :key="stat.id" class="stat-row">
            <span>{{ stat.teamCode }}</span>
            <strong>{{ stat.possession }}%</strong>
          </div>
        </div>
      </div>
    </template>

    <ToastNotification />
  </div>
</template>

<script setup lang="ts">
import { useWorldCupStore } from '~/stores/worldCup'
import type { Stadium, Team } from '~/services/types'
import { getStadiumField, getTeamName } from '~/services/worldCupService'
import FavoriteButton from '~/components/common/FavoriteButton.vue'
import MatchStatusBadge from '~/components/matches/MatchStatusBadge.vue'

const { t, locale } = useI18n()
const store = useWorldCupStore()
const route = useRoute()
const router = useRouter()
const { formatUserTime, formatEgyptTime } = useTimezone()
const { executeRefresh, cooldownSeconds } = useFootballRefreshCoordinator()
const matchId = computed(() => String(route.params.id))

const initialLoading = ref(!store.getMatchById(matchId.value))
const refreshLoading = ref(false)
const refreshCooldown = ref(0)

const match = computed(() => store.getMatchById(matchId.value) || store.fixtureDetail?.fixture || null)
const homeTeam = computed(() => match.value ? store.getTeamByCode(match.value.homeTeamCode) : undefined)
const awayTeam = computed(() => match.value ? store.getTeamByCode(match.value.awayTeamCode) : undefined)
const homeTeamObj = computed(() => store.allTeams.find(t => t.code === match.value?.homeTeamCode))
const awayTeamObj = computed(() => store.allTeams.find(t => t.code === match.value?.awayTeamCode))
const events = computed(() => store.fixtureDetail?.events || store.matchEvents.filter(e => e.matchId === matchId.value))
const stats = computed(() => store.fixtureDetail?.stats || store.matchStats.filter(s => s.matchId === matchId.value))
const isUpcoming = computed(() => match.value && match.value.status !== 'live' && match.value.status !== 'finished')
const isLive = computed(() => match.value?.status === 'live')
const isFinished = computed(() => match.value?.status === 'finished')
const minute = computed(() => {
  if (match.value?.status === 'live') return 'LIVE'
  return ''
})
const scoreDisplay = computed(() => !match.value ? '' : match.value.status === 'live' || match.value.status === 'finished' ? `${match.value.homeScore ?? 0} - ${match.value.awayScore ?? 0}` : formatUserTime(match.value.kickoffAtUtc))
const halfScore = computed(() => {
  if (!match.value || (match.value.homeHalfScore == null && match.value.awayHalfScore == null)) return null
  return { home: match.value.homeHalfScore ?? '-', away: match.value.awayHalfScore ?? '-' }
})
const penScore = computed(() => {
  if (!match.value || (match.value.homeTeamPenalties == null && match.value.awayTeamPenalties == null)) return null
  return { home: match.value.homeTeamPenalties ?? '-', away: match.value.awayTeamPenalties ?? '-' }
})
const localKickoff = computed(() => match.value ? formatUserTime(match.value.kickoffAtUtc) : '')
const egyptKickoff = computed(() => match.value ? formatEgyptTime(match.value.kickoffAtUtc) : '')
const shareTitle = computed(() => match.value ? `${teamName(homeTeam.value)} vs ${teamName(awayTeam.value)} - ${t('app.worldCup')}` : t('app.worldCup'))

const capabilities = computed(() => ({
  hasEvents: events.value.length > 0,
  hasStatistics: stats.value.length > 0,
  hasLineups: false,
  hasVenue: Boolean(stadiumField('name')),
  hasReferee: Boolean(match.value?.refereeName),
  hasBroadcasts: false,
  hasGroupContext: Boolean(match.value?.group && groupStandings.value.length),
  hasScoreBreakdown: isFinished.value || isLive.value,
}))

const groupStandings = computed(() => {
  if (!match.value?.group) return []
  return store.allStandings.filter(s => s.group === match.value!.group)
})

const homePosition = computed(() => {
  if (!match.value?.group) return null
  const entry = groupStandings.value.find(s => s.teamCode === match.value?.homeTeamCode)
  return entry?.position ?? null
})

const awayPosition = computed(() => {
  if (!match.value?.group) return null
  const entry = groupStandings.value.find(s => s.teamCode === match.value?.awayTeamCode)
  return entry?.position ?? null
})

const teamContexts = computed(() => {
  if (!match.value) return []
  const all = store.allMatches
  return [match.value.homeTeamCode, match.value.awayTeamCode].filter(Boolean).map(code => {
    const team = store.getTeamByCode(code)
    const teamMatches = all.filter(m => m.homeTeamCode === code || m.awayTeamCode === code)
    const sorted = teamMatches.sort((a, b) => new Date(a.kickoffAtUtc).getTime() - new Date(b.kickoffAtUtc).getTime())
    const idx = sorted.findIndex(m => m.id === match.value?.id)
    return {
      code,
      name: teamName(team),
      flagUrl: team?.flagUrl || '',
      prevMatch: idx > 0 ? sorted[idx - 1] : null,
      nextMatch: idx >= 0 && idx < sorted.length - 1 ? sorted[idx + 1] : null,
    }
  })
})

function teamName(team?: Team): string { return getTeamName(team, locale.value) }
function stadiumField(field: 'name' | 'city' | 'country'): string {
  if (!match.value) return ''
  const stadium = store.getStadiumById(match.value.stadiumId) as Stadium | undefined
  return getStadiumField(stadium, field, locale.value)
}
function relativeTime(utc: string): string {
  const seconds = Math.max(0, Math.floor((Date.now() - new Date(utc).getTime()) / 1000))
  if (seconds < 60) return t('dataState.updatedSecondsAgo', { count: seconds })
  if (seconds < 3600) return t('dataState.updatedMinutesAgo', { count: Math.floor(seconds / 60) })
  return new Intl.DateTimeFormat(locale.value, { dateStyle: 'medium', timeStyle: 'short' }).format(new Date(utc))
}

async function loadDetails() {
  if (!match.value) initialLoading.value = true
  try {
    await store.loadFixtureDetails(matchId.value)
  } catch { /* ignore */ }
  finally { initialLoading.value = false }
}

async function manualRefresh() {
  if (refreshLoading.value || refreshCooldown.value > 0) return
  refreshLoading.value = true
  refreshCooldown.value = 15
  const timer = setInterval(() => {
    refreshCooldown.value = Math.max(0, refreshCooldown.value - 1)
    if (refreshCooldown.value <= 0) clearInterval(timer)
  }, 1000)
  try {
    await executeRefresh(`fixture:${matchId.value}` as any, async () => {
      await store.loadFixtureDetails(matchId.value)
    })
  } catch { /* ignore */ }
  finally { refreshLoading.value = false }
}

watch(() => route.params.id, () => {
  initialLoading.value = !store.getMatchById(String(route.params.id))
  loadDetails()
})

onMounted(loadDetails)

useHead({ title: computed(() => match.value ? `${teamName(homeTeam.value)} vs ${teamName(awayTeam.value)} - ${t('match.matchDetails')}` : t('match.matchDetails')) })
</script>

<style scoped>
.match-center { max-width: 1080px; margin: 0 auto; padding: var(--space-page); display: grid; gap: 1rem; }
.match-header-bar { display: flex; justify-content: space-between; align-items: center; gap: .75rem; flex-wrap: wrap; }
.back-link { color: var(--color-text-secondary); font-weight: 800; font-size: .85rem; }
.header-actions { display: flex; flex-wrap: wrap; gap: .4rem; align-items: center; }
.refresh-btn { min-width: 2.5rem; min-height: 2.5rem; border-radius: 999px; border: 1px solid var(--color-border); background: rgba(255,255,255,.05); color: var(--color-text-primary); display: inline-flex; align-items: center; justify-content: center; font-size: 1rem; position: relative; }
.refresh-btn:hover { background: rgba(255,255,255,.09); }
.refresh-btn:disabled { opacity: .5; }
.refresh-btn.spinning .refresh-icon { animation: spin 1s linear infinite; }
.cooldown-badge { position: absolute; top: -.25rem; right: -.25rem; background: var(--color-accent); color: #06101f; font-size: .65rem; font-weight: 900; border-radius: 999px; padding: .05rem .3rem; min-width: 1rem; text-align: center; }
@keyframes spin { to { transform: rotate(360deg); } }
.empty-detail { padding: 3rem 0; }
.scoreboard-hero { display: grid; grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr); gap: 1rem; align-items: center; border: 1px solid var(--color-border); border-radius: var(--radius-xl); padding: clamp(1rem, 4vw, 2rem); background: var(--color-surface); }
.team-col { display: grid; gap: .5rem; justify-items: center; text-align: center; }
.team-crest { width: clamp(3.5rem, 10vw, 5.5rem); height: clamp(3.5rem, 10vw, 5.5rem); border-radius: 999px; object-fit: cover; }
.team-crest-fallback { width: clamp(3.5rem, 10vw, 5.5rem); height: clamp(3.5rem, 10vw, 5.5rem); border-radius: 999px; background: rgba(255,255,255,.06); display: grid; place-items: center; font-size: 1.5rem; font-weight: 950; color: var(--color-text-secondary); }
.team-name { font-size: clamp(1.1rem, 3vw, 1.7rem); font-weight: 950; }
.group-pos { font-size: .78rem; color: var(--color-text-secondary); background: rgba(255,255,255,.06); padding: .15rem .6rem; border-radius: 999px; }
.score-col { display: grid; gap: .3rem; justify-items: center; min-width: 10rem; }
.score-main { color: var(--color-warning); font-size: clamp(2rem, 6vw, 3.5rem); font-weight: 950; font-variant-numeric: tabular-nums; }
.score-half, .score-pen { font-size: .82rem; color: var(--color-text-secondary); }
.live-minute { color: var(--color-live); font-weight: 900; font-size: .85rem; }
.kickoff-info { display: grid; gap: .15rem; margin-top: .35rem; }
.tz-row { font-size: .82rem; color: var(--color-text-secondary); }
.tz-row.cairo { font-size: .72rem; opacity: .8; }
.countdown-section { width: 100%; max-width: 22rem; margin-top: .5rem; }
.detail-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(24rem, 100%), 1fr)); gap: 1rem; }
.panel { border: 1px solid var(--color-border); border-radius: var(--radius-xl); background: var(--color-surface); padding: 1rem; }
.panel h2 { margin-bottom: .75rem; font-size: 1rem; font-weight: 950; }
.panel dl { display: grid; gap: .45rem; }
.panel dl div { display: flex; justify-content: space-between; gap: 1rem; border-bottom: 1px solid var(--color-border); padding: .45rem 0; font-size: .85rem; }
.panel dt { color: var(--color-text-secondary); }
.score-table { display: grid; gap: .25rem; }
.score-row { display: grid; grid-template-columns: 1fr 3rem 3rem; gap: .5rem; padding: .25rem 0; border-bottom: 1px solid var(--color-border); font-size: .85rem; text-align: center; }
.score-row.header { font-weight: 800; color: var(--color-text-secondary); border-bottom: 2px solid var(--color-border); }
.score-row span:first-child { text-align: left; }
.team-context-card { margin-bottom: .75rem; }
.tc-header { display: flex; align-items: center; gap: .65rem; margin-bottom: .5rem; }
.tc-flag { width: 1.5rem; height: 1.5rem; border-radius: 50%; object-fit: cover; }
.tc-grid { display: grid; gap: .35rem; padding-inline-start: 2.15rem; }
.tc-item { display: flex; gap: .5rem; font-size: .82rem; }
.tc-label { color: var(--color-text-secondary); }
.tc-value { color: var(--color-accent); }
.event-row, .stat-row { display: flex; justify-content: space-between; gap: 1rem; border-bottom: 1px solid var(--color-border); padding: .45rem 0; font-size: .85rem; }
@media (max-width: 760px) { .scoreboard-hero { grid-template-columns: 1fr; } .score-col { order: -1; } }
</style>
