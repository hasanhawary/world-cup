<template>
  <div class="groups-page">
    <div class="page-heading">
      <div>
        <h1>{{ t('groups.title') }}</h1>
        <p>{{ t('groups.subtitle') }}</p>
      </div>
      <DataFreshness :state="store.dataState" :last-updated="store.lastUpdated" :message="store.dataMessage" />
      <RefreshButton resource-key="standings" :fetcher="() => store.loadAllData(true)" />
    </div>

    <div v-if="store.allGroups.length" class="group-selector" role="tablist" :aria-label="t('groups.title')">
      <button v-for="group in store.allGroups" :key="group.id" type="button" role="tab" :aria-selected="selectedGroup === group.id" :class="{ active: selectedGroup === group.id }" @click="selectedGroup = group.id">
        {{ t('groups.group') }} {{ group.id }}
      </button>
    </div>

    <LoadingSkeleton v-if="store.loading" />
    <EmptyState v-else-if="!store.allGroups.length" :title="t('groups.noVerifiedGroups')" icon="table" />
    <div v-else class="tables-grid">
      <section class="panel main-table">
        <h2>{{ t('groups.group') }} {{ selectedGroup }}</h2>
        <div class="table-scroll">
          <GroupTable v-if="selectedStandings.length" :standings="selectedStandings" :highlight-team="selectedTeam || store.favoriteCountry.code || undefined" />
        </div>
      </section>

      <aside class="panel side-panel">
        <h2>{{ t('groups.pathHighlight') }}</h2>
        <select v-model="selectedTeam" class="team-select">
          <option value="">{{ t('match.allTeams') }}</option>
          <option v-for="team in store.allTeams" :key="team.code" :value="team.code">{{ teamName(team) }}</option>
        </select>
        <p class="muted">{{ selectedTeam ? t('groups.selectedTeamHint') : t('groups.selectTeamHint') }}</p>
      </aside>

      <section class="panel third-place">
        <h2>{{ t('groups.bestThird') }}</h2>
        <template v-if="thirdPlaceRanking.length">
          <div class="table-scroll">
            <GroupTable :standings="thirdPlaceRanking" :highlight-team="selectedTeam || undefined" />
          </div>
        </template>
        <EmptyState v-else inline :title="t('groups.noThirdPlace')" icon="table" />
      </section>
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
const route = useRoute()
const { getGroupStandings, thirdPlaceRanking } = useStandings()

const selectedGroup = ref('')
const selectedTeam = ref('')

watch(() => store.allGroups, groups => {
  if (!selectedGroup.value && groups.length) selectedGroup.value = String(route.query.group || groups[0].id)
}, { immediate: true })

const selectedStandings = computed(() => getGroupStandings(selectedGroup.value))
function teamName(team?: Team): string { return getTeamName(team, locale.value) }

useHead({ title: () => `${t('groups.title')} - ${t('app.title')}` })
</script>

<style scoped>
.groups-page { max-width: 1180px; margin: 0 auto; padding: var(--space-page); display: grid; gap: 1rem; }
.page-heading { display: flex; justify-content: space-between; align-items: end; gap: 1rem; }
.page-heading h1 { font-size: clamp(1.8rem, 4vw, 3rem); font-weight: 950; letter-spacing: -.04em; }
.page-heading p, .muted { color: var(--color-text-secondary); font-size: .85rem; }
.group-selector { display: flex; gap: .4rem; overflow-x: auto; padding-bottom: .35rem; scrollbar-width: thin; }
.group-selector button, .team-select { min-height: 2.4rem; border-radius: 999px; border: 1px solid var(--color-border); background: rgba(255,255,255,.05); color: var(--color-text-primary); padding: 0 .85rem; white-space: nowrap; font-size: .82rem; flex-shrink: 0; }
.group-selector button.active { background: var(--color-accent); color: #06101f; border-color: transparent; font-weight: 900; }
.tables-grid { display: grid; grid-template-columns: minmax(0, 1fr) minmax(14rem, .34fr); gap: 1rem; }
.panel { border: 1px solid var(--color-border); border-radius: var(--radius-xl); background: var(--color-surface); padding: .85rem; display: grid; gap: .75rem; }
.panel h2 { font-weight: 950; font-size: 1.05rem; }
.table-scroll { overflow-x: auto; margin: -.2rem -.4rem; padding: .2rem .4rem; }
.side-panel { align-content: start; }
.third-place { grid-column: 1 / -1; }
@media (max-width: 860px) { .page-heading { flex-direction: column; align-items: flex-start; } .tables-grid { grid-template-columns: 1fr; } }
</style>
