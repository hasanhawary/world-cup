<template>
  <div class="egypt-page">
    <header class="egypt-hero">
      <DataFreshness :state="store.dataState" :last-updated="store.lastUpdated" :message="store.dataMessage" />
      <RefreshButton resource-key="bootstrap" :fetcher="() => store.loadAllData(true)" />
      <div class="hero-main">
        <img v-if="egyptTeam?.flagUrl" :src="egyptTeam.flagUrl" :alt="t('egypt.egypt')" />
        <div>
          <p>{{ t('egypt.nationalTeam') }}</p>
          <h1>{{ t('egypt.title') }}</h1>
        </div>
      </div>
    </header>

    <section class="section">
      <h2>{{ t('egypt.nextMatch') }}</h2>
      <div v-if="nextEgyptMatch" class="next-grid">
        <MatchRow :match="nextEgyptMatch" :home-team="getTeam(nextEgyptMatch.homeTeamCode)" :away-team="getTeam(nextEgyptMatch.awayTeamCode)" :stadium="getStadium(nextEgyptMatch.stadiumId)" />
        <div class="side-panel">
          <CountdownTimer :target-utc="nextEgyptMatch.kickoffAtUtc" :label="t('egypt.untilNextMatch')" />
          <div class="time-stack">
            <span>{{ t('times.yourTimezone') }}: {{ formatUserTime(nextEgyptMatch.kickoffAtUtc) }}</span>
            <span>{{ t('times.egypt') }}: {{ formatEgyptTime(nextEgyptMatch.kickoffAtUtc) }} (Africa/Cairo)</span>
          </div>
          <div class="action-row">
            <AddToCalendarButton :home-team="teamName(getTeam(nextEgyptMatch.homeTeamCode))" :away-team="teamName(getTeam(nextEgyptMatch.awayTeamCode))" :kickoff-at-utc="nextEgyptMatch.kickoffAtUtc" :stadium="stadiumField(nextEgyptMatch.stadiumId, 'name')" :city="stadiumField(nextEgyptMatch.stadiumId, 'city')" :stage="nextEgyptMatch.stage" />
            <FavoriteButton :id="nextEgyptMatch.id" type="match" :label="t('favorites.match')" />
          </div>
        </div>
      </div>
      <EmptyState v-else inline :title="t('egypt.noVerifiedMatch')" :description="t('dataState.no-data')" icon="calendar" />
    </section>

    <section class="section two-column">
      <div class="panel">
        <h2>{{ t('egypt.groupStandings') }}</h2>
        <GroupTable v-if="egyptStandings.length" :standings="egyptStandings" highlight-team="EGY" />
        <EmptyState v-else inline :title="t('groups.noVerifiedGroups')" :description="t('qualification.unavailable')" icon="table" />
      </div>
      <div class="panel">
        <h2>{{ t('qualification.title') }}</h2>
        <QualificationStatus :status="qualificationStatus" />
      </div>
    </section>

    <section class="section two-column">
      <div class="panel">
        <h2>{{ t('egypt.previousResults') }}</h2>
        <MatchTimeline v-if="previousResults.length" :matches="previousResults" />
        <EmptyState v-else inline :title="t('egypt.noPreviousResults')" :description="t('match.providerUnavailable')" icon="clock" />
      </div>
      <div class="panel">
        <h2>{{ t('egypt.upcomingMatches') }}</h2>
        <MatchTimeline v-if="upcomingEgyptMatches.length" :matches="upcomingEgyptMatches" />
        <EmptyState v-else inline :title="t('egypt.noUpcomingVerified')" :description="t('match.providerUnavailable')" icon="calendar" />
      </div>
    </section>

    <section class="section">
      <div class="panel">
        <h2>{{ t('egypt.tournamentStatistics') }}</h2>
        <div class="stats-grid">
          <div><strong>{{ previousResults.length }}</strong><span>{{ t('standings.played') }}</span></div>
          <div><strong>{{ egyptGoalsFor }}</strong><span>{{ t('standings.goalsFor') }}</span></div>
          <div><strong>{{ egyptGoalsAgainst }}</strong><span>{{ t('standings.goalsAgainst') }}</span></div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { useWorldCupStore } from '~/stores/worldCup'
import type { Stadium, Team } from '~/services/types'
import { getStadiumField, getTeamName } from '~/services/worldCupService'
import DataFreshness from '~/components/common/DataFreshness.vue'
import FavoriteButton from '~/components/common/FavoriteButton.vue'
import QualificationStatus from '~/components/egypt/QualificationStatus.vue'
import MatchRow from '~/components/matches/MatchRow.vue'
import MatchTimeline from '~/components/matches/MatchTimeline.vue'

const { t, locale } = useI18n()
const store = useWorldCupStore()
const { formatUserTime, formatEgyptTime } = useTimezone()
const { egyptTeam, egyptMatches, nextEgyptMatch, egyptStandings, qualificationStatus } = useEgypt()

const previousResults = computed(() => egyptMatches.value.filter(match => match.status === 'finished'))
const upcomingEgyptMatches = computed(() => egyptMatches.value.filter(match => match.status !== 'finished'))
const egyptGoalsFor = computed(() => previousResults.value.reduce((total, match) => total + (match.homeTeamCode === 'EGY' ? match.homeScore || 0 : match.awayScore || 0), 0))
const egyptGoalsAgainst = computed(() => previousResults.value.reduce((total, match) => total + (match.homeTeamCode === 'EGY' ? match.awayScore || 0 : match.homeScore || 0), 0))

function getTeam(code: string): Team | undefined { return store.getTeamByCode(code) }
function getStadium(id: string): Stadium | undefined { return store.getStadiumById(id) }
function teamName(team?: Team): string { return getTeamName(team, locale.value) }
function stadiumField(id: string, field: 'name' | 'city' | 'country'): string { return getStadiumField(getStadium(id), field, locale.value) }

useHead({ title: () => `${t('egypt.title')} - ${t('app.title')}` })
</script>

<style scoped>
.egypt-page { max-width: 1180px; margin: 0 auto; padding: var(--space-page); display: grid; gap: 1.25rem; }
.egypt-hero { border: 1px solid var(--color-border); border-radius: var(--radius-xl); padding: clamp(1rem, 4vw, 2rem); background: radial-gradient(circle at 10% 20%, rgba(200,16,46,.18), transparent 24rem), var(--color-surface); display: grid; gap: 1.2rem; }
.hero-main { display: flex; align-items: center; gap: 1rem; }
.hero-main img { width: clamp(4rem, 14vw, 6rem); height: clamp(4rem, 14vw, 6rem); border-radius: 50%; object-fit: cover; }
.hero-main p { color: var(--color-text-secondary); font-weight: 900; }
.hero-main h1 { font-size: clamp(2rem, 6vw, 4rem); font-weight: 950; letter-spacing: -.04em; }
.section { display: grid; gap: .85rem; }
.section h2 { font-size: 1.15rem; font-weight: 950; }
.next-grid { display: grid; grid-template-columns: minmax(0, 1fr) minmax(16rem, .5fr); gap: 1rem; }
.two-column { display: grid; grid-template-columns: minmax(0, 1fr) minmax(14rem, .5fr); gap: 1rem; }
.panel, .side-panel { border: 1px solid var(--color-border); border-radius: var(--radius-xl); background: var(--color-surface); padding: .85rem; }
.side-panel { display: grid; gap: .85rem; }
.time-stack { display: grid; gap: .3rem; color: var(--color-text-secondary); font-size: .82rem; }
.action-row { display: flex; flex-wrap: wrap; gap: .5rem; }
.stats-grid { display: grid; grid-template-columns: repeat(3, minmax(0,1fr)); gap: .65rem; }
.stats-grid div { border-radius: var(--radius-lg); background: rgba(255,255,255,.04); padding: .85rem; display: grid; gap: .15rem; }
.stats-grid strong { font-size: 1.75rem; color: var(--color-warning); }
.stats-grid span { color: var(--color-text-secondary); font-size: .82rem; }
@media (max-width: 860px) { .next-grid, .two-column { grid-template-columns: 1fr; } }
</style>
