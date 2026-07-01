<template>
  <div class="map-page">
    <div class="page-heading">
      <div>
        <h1>{{ t('map.title') }}</h1>
        <p>{{ t('map.subtitle') }}</p>
      </div>
      <DataFreshness :state="store.dataState" :last-updated="store.lastUpdated" :message="store.dataMessage" />
    </div>

    <div class="map-controls">
      <input :value="selectedDate" type="date" :aria-label="t('match.pickDate')" @input="selectedDate = ($event.target as HTMLInputElement).value" />
      <select :value="selectedTeam" @input="selectedTeam = ($event.target as HTMLSelectElement).value">
        <option value="">{{ t('match.allTeams') }}</option>
        <option v-for="team in store.allTeams" :key="team.code" :value="team.code">{{ teamName(team) }}</option>
      </select>
      <button type="button" :class="{ active: selectedTeam === 'EGY' }" @click="selectedTeam = selectedTeam === 'EGY' ? '' : 'EGY'">{{ t('map.highlightEgypt') }}</button>
      <button type="button" @click="resetView" :title="t('map.resetView')">⟲</button>
      <button type="button" @click="resetFilters">{{ t('match.reset') }}</button>
    </div>

    <div class="map-shell">
      <ClientOnly>
        <MapFallback :stadiums="mapStadiums" :matches="store.allMatches" :highlight-team="selectedTeam" :date="selectedDate" @stadium-click="openDrawer" />
        <template #fallback>
          <div class="map-loading">{{ t('map.loading') }}</div>
        </template>
      </ClientOnly>
    </div>

    <Teleport to="body">
      <div v-if="selectedStadium" class="drawer-backdrop" @click.self="closeDrawer">
        <aside ref="drawerRef" class="stadium-drawer" :dir="dir" :lang="locale" role="dialog" :aria-label="stadiumField('name')" tabindex="-1">
          <div class="drawer-header">
            <button ref="closeBtnRef" type="button" class="close-button" @click="closeDrawer" :aria-label="t('actions.close')">×</button>
          </div>
          <div class="stadium-icon">{{ stadiumField('name')?.charAt(0) }}</div>
          <h2>{{ stadiumField('name') }}</h2>
          <p class="stadium-location">{{ stadiumField('city') }}, {{ stadiumField('country') }}</p>
          <p v-if="selectedStadium.capacity" class="stadium-capacity">{{ t('stadiums.capacity') }}: {{ selectedStadium.capacity.toLocaleString(locale) }}</p>
          <div class="stadium-matches">
            <h3>{{ t('stadiums.matchesAt', { name: stadiumField('name') }) }}</h3>
            <p v-if="stadiumMatchCount > 0" class="match-count">{{ stadiumMatchCount }} {{ t('map.matches') }}</p>
            <MatchTimeline v-if="stadiumMatches.length" :matches="stadiumMatches" />
            <EmptyState v-else inline :title="t('stadiums.noMatches')" icon="calendar" />
          </div>
        </aside>
      </div>
    </Teleport>
  </div>
</template>

<script setup lang="ts">
import { useWorldCupStore } from '~/stores/worldCup'
import type { Match, Stadium, Team } from '~/services/types'
import { getStadiumField, getTeamName } from '~/services/worldCupService'
import { verifiedStadiums } from '~/data/world-cup-2026-stadiums'
import DataFreshness from '~/components/common/DataFreshness.vue'
import MatchTimeline from '~/components/matches/MatchTimeline.vue'
import { nextTick } from 'vue'

const { t, locale, dir } = useI18n()
const store = useWorldCupStore()
const route = useRoute()
const router = useRouter()

const selectedDate = ref('')
const selectedTeam = ref('')
const selectedStadium = ref<Stadium | null>(null)
const drawerRef = ref<HTMLElement | null>(null)
const closeBtnRef = ref<HTMLElement | null>(null)

const mapStadiums = computed<Stadium[]>(() => {
  return verifiedStadiums.map(vs => ({
    id: vs.id,
    name: { en: vs.nameEn, ar: vs.nameAr },
    slug: vs.id,
    city: { en: vs.city, ar: vs.city },
    country: { en: vs.country, ar: vs.country },
    capacity: vs.capacity,
    latitude: vs.latitude,
    longitude: vs.longitude,
    imageUrl: null,
  }))
})

const stadiumMatches = computed(() => {
  if (!selectedStadium.value) return []
  const alias = selectedStadium.value?.name?.en?.toLowerCase() || ''
  return store.allMatches.filter(m => {
    if (!m.stadiumId) return false
    const vs = verifiedStadiums.find(s => s.id === m.stadiumId)
    if (vs) return vs.nameEn.toLowerCase() === alias || vs.aliases.some(a => a.toLowerCase() === alias)
    return m.stadiumId === selectedStadium.value?.id
  })
})

const stadiumMatchCount = computed(() => stadiumMatches.value.length)

function teamName(team?: Team): string { return getTeamName(team, locale.value) }
function stadiumField(field: 'name' | 'city' | 'country'): string { return getStadiumField(selectedStadium.value ?? undefined, field, locale.value) }

function openDrawer(stadium: Stadium) {
  selectedStadium.value = stadium
  nextTick(() => closeBtnRef.value?.focus())
}

function closeDrawer() {
  selectedStadium.value = null
}

function resetFilters() { selectedDate.value = ''; selectedTeam.value = '' }
function resetView() { selectedDate.value = ''; selectedTeam.value = '' }

function handleKeyDown(e: KeyboardEvent) {
  if (e.key === 'Escape' && selectedStadium.value) {
    closeDrawer()
  }
}

onMounted(() => {
  document.addEventListener('keydown', handleKeyDown)
  if (route.query.team) selectedTeam.value = String(route.query.team)
  if (route.query.date) selectedDate.value = String(route.query.date)
})
onUnmounted(() => {
  document.removeEventListener('keydown', handleKeyDown)
})

watch([selectedTeam, selectedDate], () => {
  router.replace({ query: { ...route.query, team: selectedTeam.value || undefined, date: selectedDate.value || undefined } })
})

useHead({ title: () => `${t('map.title')} - ${t('app.title')}` })
</script>

<style scoped>
.map-page { max-width: 1200px; margin: 0 auto; padding: var(--space-page); display: grid; gap: 1rem; }
.page-heading { display: flex; justify-content: space-between; align-items: end; gap: 1rem; }
.page-heading h1 { font-size: clamp(1.8rem, 4vw, 3rem); font-weight: 950; letter-spacing: -.04em; }
.page-heading p { color: var(--color-text-secondary); font-size: .85rem; }
.map-controls { display: flex; gap: .4rem; flex-wrap: wrap; }
.map-controls button, .map-controls select, .map-controls input { min-height: 2.4rem; border-radius: .75rem; border: 1px solid var(--color-border); background: rgba(255,255,255,.05); color: var(--color-text-primary); padding: 0 .75rem; font-size: .82rem; }
.map-controls button.active { background: var(--color-accent); color: #06101f; border-color: transparent; font-weight: 800; }
.map-shell { height: min(72vh, 720px); min-height: 420px; border-radius: var(--radius-xl); overflow: hidden; position: relative; }
.map-loading { display: grid; place-items: center; height: 100%; color: var(--color-text-secondary); }
.drawer-backdrop { position: fixed; inset: 0; z-index: 80; background: rgba(0,0,0,.55); display: flex; justify-content: flex-end; }
.stadium-drawer { width: min(100%, 440px); max-height: 100%; overflow-y: auto; background: var(--color-background-soft); border-inline-start: 1px solid var(--color-border); padding: 1rem; display: grid; align-content: start; gap: .75rem; }
.drawer-header { display: flex; justify-content: flex-end; }
.close-button { width: 2.5rem; height: 2.5rem; border-radius: 50%; background: rgba(255,255,255,.06); color: var(--color-text-primary); font-size: 1.4rem; display: grid; place-items: center; }
.stadium-icon { width: 3.5rem; height: 3.5rem; border-radius: 1rem; display: grid; place-items: center; background: rgba(78,167,255,.16); color: var(--color-accent); font-size: 1.75rem; font-weight: 950; }
.stadium-drawer h2 { font-size: 1.3rem; font-weight: 950; }
.stadium-location, .stadium-capacity { color: var(--color-text-secondary); font-size: .85rem; }
.stadium-matches h3 { font-size: 1rem; font-weight: 950; margin-bottom: .5rem; }
.match-count { color: var(--color-text-secondary); font-size: .82rem; margin-bottom: .5rem; }
@media (max-width: 760px) {
  .page-heading { flex-direction: column; align-items: flex-start; }
  .map-shell { min-height: 520px; }
  .drawer-backdrop { align-items: flex-end; }
  .stadium-drawer { width: 100%; max-height: 75vh; border-radius: var(--radius-xl) var(--radius-xl) 0 0; border-inline-start: none; }
}
</style>
