<template>
  <section class="live-hero">
    <div class="hero-copy">
      <DataFreshness :state="store.dataState" :last-updated="store.lastUpdated" :message="store.dataMessage" />
      <h1>{{ title }}</h1>
      <p>{{ subtitle }}</p>
      <div class="hero-actions">
        <NuxtLink v-if="match" :to="`/matches/${match.id}`" class="primary-action">{{ t('match.openCenter') }}</NuxtLink>
        <NuxtLink to="/matches" class="secondary-action">{{ t('nav.matches') }}</NuxtLink>
      </div>
    </div>

    <div v-if="match" class="hero-match">
      <div class="status-line">
        <MatchStatusBadge :status="match.status" />
        <span v-if="match.status === 'live'">{{ t('match.minute', { minute: 'LIVE' }) }}</span>
      </div>
      <div class="hero-teams">
        <div>
          <img v-if="home?.flagUrl" :src="home.flagUrl" :alt="teamName(home)" />
          <strong>{{ teamName(home) }}</strong>
        </div>
        <span>{{ match.status === 'live' || match.status === 'finished' ? `${match.homeScore ?? 0} - ${match.awayScore ?? 0}` : formatUserTime(match.kickoffAtUtc) }}</span>
        <div>
          <img v-if="away?.flagUrl" :src="away.flagUrl" :alt="teamName(away)" />
          <strong>{{ teamName(away) }}</strong>
        </div>
      </div>
      <div class="venue-line">{{ venueLine }}</div>
      <CountdownTimer v-if="match.status === 'upcoming'" :target-utc="match.kickoffAtUtc" :label="t('match.untilMatch')" />
    </div>
  </section>
</template>

<script setup lang="ts">
import type { Match } from '~/services/types'
import { getStadiumField, getTeamName } from '~/services/worldCupService'
import DataFreshness from '~/components/common/DataFreshness.vue'
import MatchStatusBadge from './MatchStatusBadge.vue'

const props = defineProps<{ match?: Match | null; title: string; subtitle: string }>()
const store = useWorldCupStore()
const { t, locale } = useI18n()
const { formatUserTime } = useTimezone()

const home = computed(() => props.match ? store.getTeamByCode(props.match.homeTeamCode) : undefined)
const away = computed(() => props.match ? store.getTeamByCode(props.match.awayTeamCode) : undefined)
const stadium = computed(() => props.match ? store.getStadiumById(props.match.stadiumId) : undefined)
const venueLine = computed(() => stadium.value ? `${getStadiumField(stadium.value, 'name', locale.value)}, ${getStadiumField(stadium.value, 'city', locale.value)}` : t('match.venueUnavailable'))
function teamName(team: any) { return getTeamName(team, locale.value) || t('match.tbd') }
</script>

<style scoped>
.live-hero { display: grid; grid-template-columns: minmax(0, .9fr) minmax(20rem, 1.1fr); gap: 1.5rem; align-items: stretch; padding: clamp(1.25rem, 4vw, 2rem); border: 1px solid var(--color-border); border-radius: var(--radius-xl); background: radial-gradient(circle at 15% 10%, rgba(78,167,255,.18), transparent 32%), linear-gradient(135deg, rgba(255,255,255,.08), rgba(255,255,255,.025)); box-shadow: var(--shadow-lg); }
.hero-copy { display: flex; flex-direction: column; justify-content: center; gap: 1rem; }
.hero-copy h1 { font-size: clamp(2rem, 6vw, 4.5rem); line-height: .95; font-weight: 950; letter-spacing: -.04em; }
.hero-copy p { max-width: 42rem; color: var(--color-text-secondary); font-size: 1rem; }
.hero-actions { display: flex; flex-wrap: wrap; gap: .75rem; }
.primary-action, .secondary-action { min-height: 2.75rem; display: inline-flex; align-items: center; justify-content: center; border-radius: 999px; padding: .75rem 1rem; font-weight: 800; }
.primary-action { color: #061426; background: var(--color-accent); }
.secondary-action { color: var(--color-text-primary); border: 1px solid var(--color-border); background: rgba(255,255,255,.05); }
.hero-match { display: grid; gap: 1rem; padding: 1rem; border-radius: var(--radius-xl); background: rgba(3,8,21,.45); border: 1px solid var(--color-border); }
.status-line, .venue-line { display: flex; align-items: center; justify-content: space-between; gap: .75rem; color: var(--color-text-secondary); font-size: .8rem; }
.hero-teams { display: grid; grid-template-columns: minmax(0,1fr) auto minmax(0,1fr); align-items: center; gap: 1rem; }
.hero-teams > div { display: grid; justify-items: center; gap: .5rem; text-align: center; }
.hero-teams img { width: clamp(3rem, 10vw, 4.5rem); height: clamp(3rem, 10vw, 4.5rem); border-radius: 999px; object-fit: cover; }
.hero-teams span { color: var(--color-warning); font-size: clamp(1.15rem, 4vw, 2rem); font-weight: 950; font-variant-numeric: tabular-nums; }
@media (max-width: 800px) { .live-hero { grid-template-columns: 1fr; } }
</style>
