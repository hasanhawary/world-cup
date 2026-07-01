<template>
  <div v-if="showDebug" class="debug-panel">
    <button type="button" class="debug-toggle" @click="open = !open">⚙</button>
    <div v-if="open" class="debug-content">
      <h3>Dev Diagnostics</h3>
      <table>
        <tr><td>Route</td><td>{{ route.path }}</td></tr>
        <tr><td>Poll active</td><td>{{ coordinator.state.pollTimers.size }} timers</td></tr>
        <tr><td>Active requests</td><td>{{ coordinator.getActiveRequestCount() }}</td></tr>
        <tr><td>Tab visible</td><td>{{ coordinator.state.tabVisible ? '✓' : '✗' }}</td></tr>
        <tr><td>Cooldown until</td><td>{{ coordinator.state.manualCooldownUntil ? new Date(coordinator.state.manualCooldownUntil).toISOString().slice(11,19) : 'none' }}</td></tr>
        <tr><td>{{ store.dataState }} </td><td>{{ store.lastUpdated?.slice(11,19) || 'never' }}</td></tr>
        <tr><td>Fixtures</td><td>{{ store.allMatches.length }}</td></tr>
        <tr><td>Teams</td><td>{{ store.allTeams.length }}</td></tr>
        <tr><td>Standings</td><td>{{ store.allStandings.length }}</td></tr>
      </table>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useWorldCupStore } from '~/stores/worldCup'

const store = useWorldCupStore()
const route = useRoute()
const { state, getActiveRequestCount } = useFootballRefreshCoordinator()
const coordinator = { state, getActiveRequestCount }
const showDebug = import.meta.dev
const open = ref(false)
</script>

<style scoped>
.debug-panel { position: fixed; bottom: 5rem; right: .5rem; z-index: 99; font-size: .65rem; }
.debug-toggle { width: 2rem; height: 2rem; border-radius: 50%; background: rgba(255,255,255,.08); border: 1px solid var(--color-border); color: var(--color-text-secondary); cursor: pointer; }
.debug-content { position: absolute; bottom: 2.5rem; right: 0; min-width: 16rem; background: rgba(6,16,31,.95); border: 1px solid var(--color-border); border-radius: .75rem; padding: .65rem; backdrop-filter: blur(12px); }
.debug-content h3 { font-weight: 800; margin-bottom: .5rem; font-size: .7rem; }
.debug-content td { padding: .15rem .35rem; }
</style>
