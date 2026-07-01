<template>
  <div class="page-shell">
    <div class="page-toolbar">
      <RefreshButton resource-key="bootstrap" :fetcher="() => store.loadAllData(true)" />
    </div>
    <LiveMatchHero :match="heroMatch" :title="heroTitle" :subtitle="heroSubtitle" />

    <section v-if="liveMatches.length" class="section">
      <div class="section-heading">
        <h2>{{ t('match.liveNow') }}</h2>
        <NuxtLink to="/matches?status=live">{{ t('actions.viewAll') }}</NuxtLink>
      </div>
      <MatchTimeline :matches="liveMatches" />
    </section>

    <section class="section">
      <div class="section-heading">
        <h2>{{ t('egypt.nextMatch') }}</h2>
        <NuxtLink to="/egypt-road">{{ t('egypt.viewAllEgypt') }}</NuxtLink>
      </div>
      <div v-if="nextEgyptMatch" class="spotlight-grid">
        <div class="spotlight-match">
          <MatchRow :match="nextEgyptMatch" :home-team="getTeam(nextEgyptMatch.homeTeamCode)" :away-team="getTeam(nextEgyptMatch.awayTeamCode)" :stadium="getStadium(nextEgyptMatch.stadiumId)" />
        </div>
        <CountdownTimer :target-utc="nextEgyptMatch.kickoffAtUtc" :label="t('egypt.untilNextMatch')" />
      </div>
      <EmptyState v-else inline :title="t('egypt.noVerifiedMatch')" :description="t('dataState.no-data')" icon="calendar" />
    </section>

    <section class="section">
      <div class="section-heading">
        <h2>{{ t('match.todayMatches') }}</h2>
        <NuxtLink to="/matches?date=today">{{ t('actions.viewAll') }}</NuxtLink>
      </div>
      <MatchTimeline v-if="todayMatches.length" :matches="todayMatches" />
      <EmptyState v-else inline :title="t('match.noMatchesToday')" :description="t('match.exploreSchedule')" icon="calendar" />
    </section>

    <section class="section summary-grid">
      <div class="panel">
        <div class="section-heading compact">
          <h2>{{ t('home.favoriteTeams') }}</h2>
          <NuxtLink to="/favorites">{{ t('nav.favorites') }}</NuxtLink>
        </div>
        <div v-if="favoriteTeamCards.length" class="favorite-list">
          <NuxtLink v-for="team in favoriteTeamCards" :key="team.code" :to="`/teams/${team.slug}`" class="favorite-team">
            <img :src="team.flagUrl" :alt="teamName(team)" />
            <span>{{ teamName(team) }}</span>
          </NuxtLink>
        </div>
        <EmptyState v-else inline :title="t('favorites.emptyTeams')" :description="t('favorites.emptyTeamsDesc')" icon="star" />
      </div>
      <div class="panel">
        <div class="section-heading compact">
          <h2>{{ t('home.quickGroups') }}</h2>
          <NuxtLink to="/groups">{{ t('actions.viewAll') }}</NuxtLink>
        </div>
        <div v-if="groups.length" class="group-pills">
          <NuxtLink v-for="group in groups.slice(0, 6)" :key="group.id" :to="`/groups?group=${group.id}`" class="group-pill">
            <strong>{{ t('groups.group') }} {{ group.id }}</strong>
            <span>{{ group.teams.length }} {{ t('groups.teams') }}</span>
          </NuxtLink>
        </div>
        <EmptyState v-else inline :title="t('groups.noVerifiedGroups')" :description="t('qualification.unavailable')" icon="table" />
      </div>
    </section>

    <section class="section map-cta">
      <div>
        <h2>{{ t('home.exploreByMap') }}</h2>
        <p>{{ t('home.mapDescription') }}</p>
      </div>
      <NuxtLink to="/map" class="primary-action">{{ t('hero.interactiveMap') }}</NuxtLink>
    </section>
  </div>
</template>

<script setup lang="ts">
import { useWorldCupStore } from '~/stores/worldCup'
import type { Match, Stadium, Team } from '~/services/types'
import { getTeamName } from '~/services/worldCupService'
import DataFreshness from '~/components/common/DataFreshness.vue'
import LiveMatchHero from '~/components/matches/LiveMatchHero.vue'
import MatchRow from '~/components/matches/MatchRow.vue'
import MatchTimeline from '~/components/matches/MatchTimeline.vue'

const { t, locale } = useI18n()
const store = useWorldCupStore()
const { favorites } = useFavorites()
useLiveMatches()

const liveMatches = computed(() => store.liveMatches)
const todayMatches = computed(() => store.todayMatches)
const nextEgyptMatch = computed(() => store.nextEgyptMatch)
const groups = computed(() => store.allGroups)
const nextMajorMatch = computed(() => todayMatches.value[0] || store.upcomingMatches[0] || null)
const heroMatch = computed(() => liveMatches.value[0] || nextEgyptMatch.value || nextMajorMatch.value)
const heroTitle = computed(() => liveMatches.value.length ? t('home.heroLive') : nextEgyptMatch.value ? t('home.heroEgypt') : t('home.heroNext'))
const heroSubtitle = computed(() => store.dataState === 'no-data' || store.dataState === 'api-unavailable' ? t('home.noDataSubtitle') : t('home.heroSubtitle'))

const favoriteTeamCards = computed(() => {
  const codes = new Set([...(favorites.value.teams || []), store.favoriteCountry.code].filter(Boolean) as string[])
  return [...codes].map(code => store.getTeamByCode(code)).filter(Boolean) as Team[]
})

function getTeam(code: string): Team | undefined { return store.getTeamByCode(code) }
function getStadium(id: string): Stadium | undefined { return store.getStadiumById(id) }
function teamName(team?: Team): string { return getTeamName(team, locale.value) }

useHead({ title: () => `${t('nav.home')} - ${t('app.title')}` })
</script>

<style scoped>
.page-shell { max-width: 1180px; margin: 0 auto; padding: var(--space-page); display: grid; gap: 1.25rem; }
.page-toolbar { display: flex; justify-content: flex-end; align-items: center; gap: .5rem; }
.section { display: grid; gap: .85rem; }
.section-heading { display: flex; align-items: center; justify-content: space-between; gap: 1rem; }
.section-heading h2, .map-cta h2 { font-size: clamp(1.1rem, 2vw, 1.45rem); font-weight: 950; }
.section-heading a { color: var(--color-accent); font-size: .82rem; font-weight: 800; white-space: nowrap; }
.spotlight-grid { display: grid; grid-template-columns: minmax(0, 1fr) minmax(14rem, .36fr); gap: .85rem; align-items: stretch; }
.spotlight-match { min-width: 0; }
.summary-grid { display: grid; grid-template-columns: repeat(2, minmax(0,1fr)); gap: 1rem; }
.panel, .map-cta { border: 1px solid var(--color-border); border-radius: var(--radius-xl); background: var(--color-surface); padding: .85rem; }
.group-pills { display: grid; grid-template-columns: repeat(2, minmax(0,1fr)); gap: .55rem; }
.group-pill { display: flex; align-items: center; justify-content: space-between; gap: .5rem; min-height: 2.75rem; border-radius: var(--radius-lg); border: 1px solid var(--color-border); background: rgba(255,255,255,.04); padding: .55rem .7rem; }
.group-pill span { color: var(--color-text-secondary); font-size: .75rem; }
.favorite-list { display: grid; gap: .5rem; }
.favorite-team { display: flex; align-items: center; gap: .65rem; font-weight: 800; min-height: 2.75rem; border-radius: var(--radius-lg); border: 1px solid var(--color-border); background: rgba(255,255,255,.04); padding: .55rem .7rem; }
.favorite-team img { width: 1.75rem; height: 1.75rem; border-radius: 50%; object-fit: cover; }
.map-cta { display: flex; justify-content: space-between; align-items: center; gap: 1rem; background: radial-gradient(circle at 10% 20%, rgba(78,167,255,.14), transparent 18rem), var(--color-surface); }
.map-cta p { color: var(--color-text-secondary); margin-top: .1rem; font-size: .85rem; }
.primary-action { min-height: 2.5rem; display: inline-flex; align-items: center; justify-content: center; border-radius: 999px; padding: .65rem 1rem; font-weight: 900; color: #06101f; background: var(--color-accent); font-size: .85rem; }
@media (max-width: 760px) { .spotlight-grid, .summary-grid { grid-template-columns: 1fr; } .map-cta { align-items: stretch; flex-direction: column; } }
</style>
