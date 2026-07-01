<template>
  <span class="match-status" :class="`status-${status}`">
    <span v-if="status === 'live'" class="live-dot" aria-hidden="true"></span>
    {{ label }}
  </span>
</template>

<script setup lang="ts">
import type { MatchStatus } from '~/services/types'

const props = defineProps<{ status: MatchStatus }>()
const { t } = useI18n()
const label = computed(() => ({ upcoming: t('match.upcoming'), live: t('match.live'), finished: t('match.finished'), postponed: t('match.postponed'), cancelled: t('match.cancelled'), suspended: t('match.suspended') })[props.status] || props.status)
</script>

<style scoped>
.match-status { display: inline-flex; align-items: center; gap: .35rem; border-radius: 999px; padding: .25rem .55rem; font-size: .72rem; font-weight: 800; border: 1px solid var(--color-border); color: var(--color-text-secondary); }
.status-live { color: var(--color-live); background: rgba(255,59,92,.09); border-color: rgba(255,59,92,.22); }
.status-finished { color: var(--color-success); background: rgba(43,213,118,.08); border-color: rgba(43,213,118,.2); }
.status-upcoming { color: var(--color-accent); background: rgba(78,167,255,.08); border-color: rgba(78,167,255,.2); }
.status-suspended, .status-postponed { color: var(--color-warning); background: rgba(244,184,74,.08); border-color: rgba(244,184,74,.22); }
.live-dot { width: .4rem; height: .4rem; border-radius: 50%; background: currentColor; animation: live-pulse 1.4s infinite; }
</style>
