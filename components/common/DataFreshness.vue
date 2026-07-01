<template>
  <div class="data-freshness" :class="stateClass" role="status" aria-live="polite">
    <span v-if="isLive" class="live-dot"></span>
    <span>{{ label }}</span>
    <span v-if="lastUpdated">{{ relativeLastUpdated }}</span>
  </div>
</template>

<script setup lang="ts">
const props = defineProps<{
  state: 'loading' | 'live' | 'fresh' | 'offline-cache' | 'api-unavailable' | 'no-data' | 'partial-data'
  lastUpdated?: string | null
  message?: string | null
}>()

const { t, locale } = useI18n()
const now = ref(Date.now())
let timer: ReturnType<typeof setInterval> | null = null

const isLive = computed(() => props.state === 'live')
const label = computed(() => t(`dataState.${props.state}`))
const stateClass = computed(() => `state-${props.state}`)
const relativeLastUpdated = computed(() => {
  if (!props.lastUpdated) return ''
  const seconds = Math.max(0, Math.floor((now.value - new Date(props.lastUpdated).getTime()) / 1000))
  if (seconds < 60) return t('dataState.updatedSecondsAgo', { count: seconds })
  const minutes = Math.floor(seconds / 60)
  if (minutes < 60) return t('dataState.updatedMinutesAgo', { count: minutes })
  return t('dataState.lastSuccess', { time: new Intl.DateTimeFormat(locale.value, { dateStyle: 'medium', timeStyle: 'short' }).format(new Date(props.lastUpdated)) })
})

onMounted(() => { timer = setInterval(() => { now.value = Date.now() }, 1000) })
onUnmounted(() => { if (timer) clearInterval(timer) })
</script>

<style scoped>
.data-freshness {
  display: inline-flex;
  min-height: 2rem;
  align-items: center;
  gap: .5rem;
  border: 1px solid var(--color-border);
  border-radius: 999px;
  background: rgba(255,255,255,.04);
  color: var(--color-text-secondary);
  padding: .35rem .75rem;
  font-size: .75rem;
}
.state-live { color: var(--color-live); border-color: color-mix(in srgb, var(--color-live) 35%, transparent); }
.state-offline-cache, .state-partial-data { color: var(--color-warning); border-color: color-mix(in srgb, var(--color-warning) 35%, transparent); }
.state-api-unavailable, .state-no-data { color: var(--color-text-secondary); }
.live-dot {
  width: .45rem;
  height: .45rem;
  border-radius: 999px;
  background: currentColor;
  box-shadow: 0 0 0 0 currentColor;
  animation: live-pulse 1.4s infinite;
}
</style>
