<template>
  <button type="button" class="refresh-btn" :class="{ spinning: loading }" :disabled="loading || cooldown > 0" @click="handleRefresh" :title="cooldown > 0 ? `${t('actions.wait')} ${cooldown}s` : t('actions.refresh')">
    <span class="refresh-icon">⟳</span>
    <span v-if="label" class="refresh-label hidden sm:inline">{{ label }}</span>
    <span v-if="cooldown > 0" class="cooldown-badge">{{ cooldown }}s</span>
  </button>
</template>

<script setup lang="ts">
import type { ResourceKey } from '~/composables/useFootballRefreshCoordinator'

const props = defineProps<{
  resourceKey: ResourceKey
  fetcher: () => Promise<void>
  label?: string
}>()

const { t } = useI18n()
const { executeRefresh, setManualCooldown, canRefresh } = useFootballRefreshCoordinator()
const loading = ref(false)
const cooldown = ref(0)
let cooldownTimer: ReturnType<typeof setInterval> | null = null

async function handleRefresh() {
  if (loading.value || cooldown.value > 0 || !canRefresh(props.resourceKey)) return
  loading.value = true
  cooldown.value = 15
  if (cooldownTimer) clearInterval(cooldownTimer)
  cooldownTimer = setInterval(() => {
    cooldown.value = Math.max(0, cooldown.value - 1)
    if (cooldown.value <= 0 && cooldownTimer) {
      clearInterval(cooldownTimer)
      cooldownTimer = null
    }
  }, 1000)
  try {
    await executeRefresh(props.resourceKey, async () => { await props.fetcher() })
  } catch { /* silent */ }
  finally { loading.value = false }
}

onUnmounted(() => { if (cooldownTimer) clearInterval(cooldownTimer) })
</script>

<style scoped>
.refresh-btn {
  min-height: 2.4rem;
  border-radius: .75rem;
  border: 1px solid var(--color-border);
  background: rgba(255,255,255,.05);
  color: var(--color-text-primary);
  display: inline-flex;
  align-items: center;
  gap: .4rem;
  padding: 0 .7rem;
  font-size: .82rem;
  position: relative;
  transition: background .15s;
}
.refresh-btn:hover:not(:disabled) { background: rgba(255,255,255,.09); }
.refresh-btn:disabled { opacity: .5; cursor: not-allowed; }
.refresh-btn.spinning .refresh-icon { animation: spin 1s linear infinite; }
.refresh-label { white-space: nowrap; }
.cooldown-badge {
  position: absolute;
  top: -.25rem;
  right: -.25rem;
  background: var(--color-accent);
  color: #06101f;
  font-size: .6rem;
  font-weight: 900;
  border-radius: 999px;
  padding: .05rem .28rem;
  min-width: .9rem;
  text-align: center;
}
@keyframes spin { to { transform: rotate(360deg); } }
</style>
