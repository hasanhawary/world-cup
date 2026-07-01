<template>
  <div class="favorites-page">
    <div class="page-heading">
      <div>
        <h1>{{ t('nav.favorites') }}</h1>
        <p>{{ t('favorites.subtitle') }}</p>
      </div>
      <button type="button" class="primary-action" @click="showSelector = true">{{ t('country.selectFavorite') }}</button>
    </div>

    <section class="panel">
      <h2>{{ t('home.favoriteTeams') }}</h2>
      <div v-if="favoriteTeams.length" class="team-grid">
        <article v-for="team in favoriteTeams" :key="team.code" class="team-card">
          <img :src="team.flagUrl" :alt="teamName(team)" />
          <strong>{{ teamName(team) }}</strong>
          <FavoriteButton :id="team.code" type="team" :label="t('favorites.team')" />
        </article>
      </div>
      <EmptyState v-else :title="t('favorites.emptyTeams')" :description="t('favorites.emptyTeamsDesc')" icon="star" />
    </section>

    <section class="panel">
      <h2>{{ t('favorites.matches') }}</h2>
      <MatchTimeline v-if="favoriteMatches.length" :matches="favoriteMatches" />
      <EmptyState v-else :title="t('favorites.emptyMatches')" :description="t('favorites.emptyMatchesDesc')" icon="calendar" />
    </section>

    <FavoriteCountrySelector v-if="showSelector" :is-change="Boolean(store.favoriteCountry.code)" @close="showSelector = false" @select="handleFavoriteSelect" />
  </div>
</template>

<script setup lang="ts">
import { useWorldCupStore } from '~/stores/worldCup'
import type { Team } from '~/services/types'
import { getTeamName } from '~/services/worldCupService'
import FavoriteButton from '~/components/common/FavoriteButton.vue'
import MatchTimeline from '~/components/matches/MatchTimeline.vue'

const { t, locale } = useI18n()
const store = useWorldCupStore()
const { favorites, isFavorite, toggleFavorite } = useFavorites()
const showSelector = ref(false)

const favoriteTeams = computed(() => {
  const codes = new Set([...(favorites.value.teams || []), store.favoriteCountry.code].filter(Boolean) as string[])
  return [...codes].map(code => store.getTeamByCode(code)).filter(Boolean) as Team[]
})
const favoriteMatches = computed(() => store.allMatches.filter(match => isFavorite('match', match.id) || isFavorite('team', match.homeTeamCode) || isFavorite('team', match.awayTeamCode)))

function teamName(team?: Team): string { return getTeamName(team, locale.value) }
function handleFavoriteSelect(data: { code: string; name: string; flagUrl: string }) {
  store.setFavoriteCountry(data.code, data.name, data.flagUrl)
  if (!isFavorite('team', data.code)) toggleFavorite('team', data.code)
  showSelector.value = false
}

useHead({ title: () => `${t('nav.favorites')} - ${t('app.title')}` })
</script>

<style scoped>
.favorites-page { max-width: 1180px; margin: 0 auto; padding: var(--space-page); display: grid; gap: 1rem; }
.page-heading { display: flex; justify-content: space-between; align-items: end; gap: 1rem; }
.page-heading h1 { font-size: clamp(2rem, 4vw, 3.25rem); font-weight: 950; letter-spacing: -.04em; }
.page-heading p { color: var(--color-text-secondary); }
.panel { border: 1px solid var(--color-border); border-radius: var(--radius-xl); background: var(--color-surface); padding: 1rem; display: grid; gap: .85rem; }
.panel h2 { font-size: 1.15rem; font-weight: 950; }
.team-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(12rem, 1fr)); gap: .75rem; }
.team-card { min-height: 5rem; display: grid; grid-template-columns: auto 1fr auto; gap: .75rem; align-items: center; border: 1px solid var(--color-border); border-radius: var(--radius-lg); padding: .85rem; background: rgba(255,255,255,.04); }
.team-card img { width: 2.5rem; height: 2.5rem; border-radius: 50%; object-fit: cover; }
.primary-action { min-height: 2.75rem; border-radius: 999px; padding: .75rem 1rem; font-weight: 900; color: #06101f; background: var(--color-accent); }
@media (max-width: 760px) { .page-heading { align-items: flex-start; flex-direction: column; } }
</style>
