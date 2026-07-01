<template>
  <div class="matches-page">
    <div class="page-heading">
      <div>
        <h1>{{ t('match.allMatches') }}</h1>
        <p>{{ t('match.timelineDescription') }}</p>
      </div>
      <DataFreshness :state="store.dataState" :last-updated="store.lastUpdated" :message="store.dataMessage" />
      <RefreshButton resource-key="fixtures" :fetcher="() => store.loadAllData(true)" />
    </div>

    <form class="filters" @submit.prevent>
      <div class="date-controls" role="group" :aria-label="t('match.dateControls')">
        <button type="button" :class="{ active: selectedDate === yesterday }" @click="setDate(yesterday)">{{ t('match.yesterday') }}</button>
        <button type="button" :class="{ active: selectedDate === today }" @click="setDate(today)">{{ t('match.today') }}</button>
        <button type="button" :class="{ active: selectedDate === tomorrow }" @click="setDate(tomorrow)">{{ t('match.tomorrow') }}</button>
        <input :value="selectedDate" type="date" :aria-label="t('match.pickDate')" @input="setDate(($event.target as HTMLInputElement).value)" />
        <button v-if="selectedDate" type="button" class="clear-date" @click="setDate('')" :title="t('match.clearDate')">×</button>
      </div>

      <div class="filter-grid">
        <input :value="searchQuery" type="search" :placeholder="t('match.searchByTeam')" @input="searchQuery = ($event.target as HTMLInputElement).value" />
        <select :value="filterStatus" @input="filterStatus = ($event.target as HTMLSelectElement).value" :aria-label="t('match.allStatus')">
          <option value="">{{ t('match.allStatus') }}</option>
          <option value="live">{{ t('match.live') }}</option>
          <option value="upcoming">{{ t('match.upcoming') }}</option>
          <option value="finished">{{ t('match.finished') }}</option>
        </select>
        <select :value="filterGroup" @input="filterGroup = ($event.target as HTMLSelectElement).value" :aria-label="t('match.allGroups')">
          <option value="">{{ t('match.allGroups') }}</option>
          <option v-for="group in store.allGroups" :key="group.id" :value="group.id">{{ t('groups.group') }} {{ group.id }}</option>
        </select>
        <select :value="filterStage" @input="filterStage = ($event.target as HTMLSelectElement).value" :aria-label="t('match.allStages')">
          <option value="">{{ t('match.allStages') }}</option>
          <option v-for="stage in stages" :key="stage" :value="stage">{{ t(`stage.${stage}`) }}</option>
        </select>
        <select :value="filterStadium" @input="filterStadium = ($event.target as HTMLSelectElement).value" :aria-label="t('match.allStadiums')">
          <option value="">{{ t('match.allStadiums') }}</option>
          <option v-for="s in store.allStadiums" :key="s.id" :value="s.id">{{ stadiumName(s) }}</option>
        </select>
        <select :value="filterTeam" @input="filterTeam = ($event.target as HTMLSelectElement).value" :aria-label="t('match.team')">
          <option value="">{{ t('match.allTeams') }}</option>
          <option v-for="team in store.allTeams" :key="team.code" :value="team.code">{{ teamName(team) }}</option>
        </select>
      </div>

      <div class="toggle-row">
        <label class="checkbox-label"><input :checked="favoritesOnly" type="checkbox" @change="favoritesOnly = ($event.target as HTMLInputElement).checked" /> {{ t('favorites.only') }}</label>
        <label class="checkbox-label"><input :checked="hideCompleted" type="checkbox" @change="setHideCompleted(($event.target as HTMLInputElement).checked)" /> {{ t('favorites.hideCompleted') }}</label>
        <button type="button" @click="resetFilters">{{ t('match.reset') }}</button>
      </div>
    </form>

    <LoadingSkeleton v-if="store.loading" />
    <ErrorState v-else-if="store.error" :message="store.error" :retry="() => store.loadAllData(true)" />
    <EmptyState v-else-if="filteredMatches.length === 0" :title="t('match.noMatches')" :description="t('match.adjustFilters')" icon="search" />
    <MatchTimeline v-else :matches="filteredMatches" />
  </div>
</template>

<script setup lang="ts">
import { useWorldCupStore } from '~/stores/worldCup'
import type { Match, Stadium, Team } from '~/services/types'
import { getStadiumField, getTeamName } from '~/services/worldCupService'
import DataFreshness from '~/components/common/DataFreshness.vue'
import MatchTimeline from '~/components/matches/MatchTimeline.vue'

const { t, locale } = useI18n()
const store = useWorldCupStore()
const route = useRoute()
const router = useRouter()
const { favorites, isFavorite, setHideCompleted } = useFavorites()
useLiveMatches()

const searchQuery = ref('')
const filterStatus = ref('')
const filterGroup = ref('')
const filterStage = ref('')
const filterStadium = ref('')
const filterTeam = ref('')
const selectedDate = ref('')
const favoritesOnly = ref(false)
const hideCompleted = ref(favorites.value.hideCompleted)
const stages = ['group', 'round_of_32', 'round_of_16', 'quarter_final', 'semi_final', 'third_place', 'final']

const today = computed(() => new Intl.DateTimeFormat('en-CA', { year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date()))
const yesterday = computed(() => { const d = new Date(); d.setDate(d.getDate() - 1); return new Intl.DateTimeFormat('en-CA', { year: 'numeric', month: '2-digit', day: '2-digit' }).format(d) })
const tomorrow = computed(() => { const d = new Date(); d.setDate(d.getDate() + 1); return new Intl.DateTimeFormat('en-CA', { year: 'numeric', month: '2-digit', day: '2-digit' }).format(d) })

onMounted(() => {
  if (route.query.date) {
    if (route.query.date === 'today') selectedDate.value = today.value
    else selectedDate.value = String(route.query.date)
  }
  if (route.query.status) filterStatus.value = String(route.query.status)
})

watch(selectedDate, (val) => {
  router.replace({ query: val ? { ...route.query, date: val } : { ...route.query, date: undefined } })
})

const filteredMatches = computed(() => {
  const localDateFormatter = new Intl.DateTimeFormat('en-CA', { timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone, year: 'numeric', month: '2-digit', day: '2-digit' })
  const query = searchQuery.value.trim().toLowerCase()
  let result = [...store.allMatches]

  if (filterStatus.value) result = result.filter(match => match.status === filterStatus.value)
  if (filterGroup.value) result = result.filter(match => match.group === filterGroup.value)
  if (filterStage.value) result = result.filter(match => match.stage === filterStage.value)
  if (filterStadium.value) result = result.filter(match => match.stadiumId === filterStadium.value)
  if (filterTeam.value) result = result.filter(match => match.homeTeamCode === filterTeam.value || match.awayTeamCode === filterTeam.value)
  if (selectedDate.value) result = result.filter(match => localDateFormatter.format(new Date(match.kickoffAtUtc)) === selectedDate.value)
  if (query) result = result.filter(match => [teamName(getTeam(match.homeTeamCode)), teamName(getTeam(match.awayTeamCode)), match.homeTeamCode, match.awayTeamCode].some(value => value.toLowerCase().includes(query)))
  if (favoritesOnly.value) result = result.filter(match => isFavorite('match', match.id) || isFavorite('team', match.homeTeamCode) || isFavorite('team', match.awayTeamCode))
  if (hideCompleted.value) result = result.filter(match => match.status !== 'finished')

  return result.sort((a, b) => Number(isFavorite('match', b.id)) - Number(isFavorite('match', a.id)) || new Date(a.kickoffAtUtc).getTime() - new Date(b.kickoffAtUtc).getTime())
})

function getTeam(code: string): Team | undefined { return store.getTeamByCode(code) }
function teamName(team?: Team): string { return getTeamName(team, locale.value) }
function stadiumName(stadium: Stadium): string { return getStadiumField(stadium, 'name', locale.value) }

function setDate(value: string) {
  selectedDate.value = value
}

function resetFilters() {
  searchQuery.value = ''
  filterStatus.value = ''
  filterGroup.value = ''
  filterStage.value = ''
  filterStadium.value = ''
  filterTeam.value = ''
  selectedDate.value = ''
  favoritesOnly.value = false
  hideCompleted.value = false
  setHideCompleted(false)
}

useHead({ title: () => `${t('match.allMatches')} - ${t('app.title')}` })
</script>

<style scoped>
.matches-page { max-width: 1180px; margin: 0 auto; padding: var(--space-page); display: grid; gap: 1.25rem; }
.page-heading { display: flex; justify-content: space-between; align-items: end; gap: 1rem; }
.page-heading h1 { font-size: clamp(1.8rem, 4vw, 3rem); font-weight: 950; letter-spacing: -.04em; }
.page-heading p { color: var(--color-text-secondary); margin-top: .15rem; font-size: .9rem; }
.filters { position: sticky; top: 3.75rem; z-index: 30; display: grid; gap: .65rem; padding: .75rem; border: 1px solid var(--color-border); border-radius: var(--radius-xl); background: rgba(6,16,31,.92); backdrop-filter: blur(18px); }
.date-controls { display: flex; flex-wrap: wrap; gap: .4rem; align-items: center; }
.date-controls button, .filters input, .filters select { min-height: 2.4rem; border-radius: .75rem; border: 1px solid var(--color-border); background: rgba(255,255,255,.05); color: var(--color-text-primary); padding: 0 .75rem; font-size: .82rem; }
.date-controls button.active { background: var(--color-accent); color: #06101f; border-color: transparent; font-weight: 800; }
.date-controls button:hover:not(.active) { background: rgba(255,255,255,.09); }
.clear-date { background: transparent !important; border-color: transparent !important; font-size: 1.2rem !important; padding: 0 .35rem !important; min-width: 2rem !important; }
.filter-grid { display: grid; grid-template-columns: minmax(12rem, 1.4fr) repeat(5, minmax(7rem, 1fr)); gap: .4rem; }
.toggle-row { display: flex; flex-wrap: wrap; gap: .75rem; align-items: center; color: var(--color-text-secondary); font-size: .82rem; }
.toggle-row button { min-height: 2.2rem; border-radius: .75rem; border: 1px solid var(--color-border); background: rgba(255,255,255,.05); color: var(--color-text-primary); padding: 0 .75rem; font-size: .8rem; }
.toggle-row button:hover { background: rgba(255,255,255,.09); }
.checkbox-label { display: inline-flex; align-items: center; gap: .35rem; cursor: pointer; }
.checkbox-label input { width: 1rem; height: 1rem; accent-color: var(--color-accent); }
@media (max-width: 900px) { .page-heading { flex-direction: column; align-items: flex-start; } .filter-grid { grid-template-columns: repeat(2, minmax(0,1fr)); } }
@media (max-width: 520px) { .filter-grid { grid-template-columns: 1fr; } .filters { top: 3.75rem; padding: .6rem; } }
</style>
