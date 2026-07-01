<template>
  <div class="bracket-page">
    <div class="page-heading">
      <div>
        <h1>{{ t('bracket.title') }}</h1>
        <p>{{ t('bracket.subtitle') }}</p>
      </div>
      <DataFreshness :state="store.dataState" :last-updated="store.lastUpdated" :message="store.dataMessage" />
    </div>

    <div class="toolbar">
      <select v-model="highlightTeam">
        <option value="">{{ t('match.allTeams') }}</option>
        <option v-for="team in store.allTeams" :key="team.code" :value="team.code">{{ teamName(team) }}</option>
      </select>
      <button type="button" @click="zoom = Math.max(.75, zoom - .1)">−</button>
      <button type="button" @click="zoom = Math.min(1.35, zoom + .1)">+</button>
    </div>

    <LoadingSkeleton v-if="store.loading" />
    <EmptyState v-else-if="!store.allBracket.length" :title="t('bracket.noData')" :description="t('bracket.noFakeAssignments')" icon="bracket" />
    <div v-else class="bracket-shell" :style="{ '--bracket-zoom': zoom }">
      <BracketView :matches="highlightedMatches" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { useWorldCupStore } from '~/stores/worldCup'
import type { Team } from '~/services/types'
import { getTeamName } from '~/services/worldCupService'
import DataFreshness from '~/components/common/DataFreshness.vue'

const { t, locale } = useI18n()
const store = useWorldCupStore()
const highlightTeam = ref('')
const zoom = ref(1)
const highlightedMatches = computed(() => store.allBracket)
function teamName(team?: Team): string { return getTeamName(team, locale.value) }

useHead({ title: () => `${t('bracket.title')} - ${t('app.title')}` })
</script>

<style scoped>
.bracket-page { max-width: 1180px; margin: 0 auto; padding: var(--space-page); display: grid; gap: 1rem; }
.page-heading { display: flex; justify-content: space-between; align-items: end; gap: 1rem; }
.page-heading h1 { font-size: clamp(2rem, 4vw, 3.25rem); font-weight: 950; letter-spacing: -.04em; }
.page-heading p { color: var(--color-text-secondary); }
.toolbar { display: flex; gap: .5rem; flex-wrap: wrap; }
.toolbar select, .toolbar button { min-height: 2.7rem; border-radius: .9rem; border: 1px solid var(--color-border); background: rgba(255,255,255,.05); color: var(--color-text-primary); padding: 0 .85rem; }
.bracket-shell { overflow-x: auto; border: 1px solid var(--color-border); border-radius: var(--radius-xl); background: var(--color-surface); padding: 1rem; transform-origin: top left; }
.bracket-shell :deep(> *) { transform: scale(var(--bracket-zoom)); transform-origin: top left; }
@media (max-width: 760px) { .page-heading { align-items: flex-start; flex-direction: column; } }
</style>
