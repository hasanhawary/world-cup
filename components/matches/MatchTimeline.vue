<template>
  <section class="timeline-card">
    <div v-for="group in grouped" :key="group.date" class="timeline-day">
      <h2>{{ group.label }}</h2>
      <div class="timeline-list">
        <MatchRow v-for="match in group.matches" :key="match.id" :match="match" :home-team="getTeam(match.homeTeamCode)" :away-team="getTeam(match.awayTeamCode)" :stadium="getStadium(match.stadiumId)" />
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import type { Match } from '~/services/types'
import MatchRow from './MatchRow.vue'

const props = defineProps<{ matches: Match[] }>()
const store = useWorldCupStore()
const { locale } = useI18n()

const grouped = computed(() => {
  const formatter = new Intl.DateTimeFormat('en-CA', { timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone, year: 'numeric', month: '2-digit', day: '2-digit' })
  const labelFormatter = new Intl.DateTimeFormat(locale.value, { weekday: 'long', month: 'long', day: 'numeric' })
  const map = new Map<string, Match[]>()
  for (const match of props.matches) {
    const key = formatter.format(new Date(match.kickoffAtUtc))
    map.set(key, [...(map.get(key) || []), match])
  }
  return [...map.entries()].sort(([a], [b]) => a.localeCompare(b)).map(([date, matches]) => ({
    date,
    label: labelFormatter.format(new Date(matches[0].kickoffAtUtc)),
    matches,
  }))
})

function getTeam(code: string) { return store.getTeamByCode(code) }
function getStadium(id: string) { return store.getStadiumById(id) }
</script>

<style scoped>
.timeline-card { display: grid; gap: 1.25rem; }
.timeline-day h2 { margin: 0 0 .75rem; color: var(--color-text-secondary); font-size: .85rem; font-weight: 900; text-transform: uppercase; letter-spacing: .08em; }
.timeline-list { display: grid; gap: .7rem; }
</style>
