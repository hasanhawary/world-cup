import type { FootballDataRateLimitState } from '~/server/utils/footballDataClient'

export type ResourceKey = 'bootstrap' | 'live' | 'standings' | 'fixtures' | `fixture:${string}` | `fixtures:${string}`

interface RefreshRequest {
  promise: Promise<unknown> | null
  abortController: AbortController | null
  lastSuccessAt: number | null
  lastAttemptAt: number | null
  active: boolean
}

interface RefreshCoordinatorState {
  requests: Map<ResourceKey, RefreshRequest>
  pollTimers: Map<ResourceKey, ReturnType<typeof setInterval>>
  tabVisible: boolean
  manualCooldownUntil: number
  rateLimit: FootballDataRateLimitState | null
  refreshInProgress: Set<ResourceKey>
}

const state: RefreshCoordinatorState = {
  requests: new Map(),
  pollTimers: new Map(),
  tabVisible: typeof document !== 'undefined' ? !document.hidden : true,
  manualCooldownUntil: 0,
  rateLimit: null,
  refreshInProgress: new Set(),
}

function getRequest(key: ResourceKey): RefreshRequest {
  if (!state.requests.has(key)) {
    state.requests.set(key, { promise: null, abortController: null, lastSuccessAt: null, lastAttemptAt: null, active: false })
  }
  return state.requests.get(key)!
}

export function useFootballRefreshCoordinator() {
  const cooldownSeconds = ref(0)
  let cooldownTimer: ReturnType<typeof setInterval> | null = null

  function canRefresh(key: ResourceKey): boolean {
    if (state.manualCooldownUntil > Date.now()) return false
    const req = getRequest(key)
    if (req.active && req.promise) return false
    return true
  }

  async function executeRefresh<T>(key: ResourceKey, fetcher: (signal: AbortSignal) => Promise<T>): Promise<T | null> {
    if (state.manualCooldownUntil > Date.now()) return null

    const req = getRequest(key)
    if (!state.refreshInProgress.has(key)) state.refreshInProgress.add(key)

    if (req.promise) {
      return req.promise as Promise<T>
    }

    const abortController = new AbortController()
    req.abortController = abortController
    req.active = true
    req.lastAttemptAt = Date.now()

    const promise = fetcher(abortController.signal)
      .then(result => {
        req.lastSuccessAt = Date.now()
        req.active = false
        req.promise = null
        state.refreshInProgress.delete(key)
        return result
      })
      .catch(error => {
        req.active = false
        req.promise = null
        state.refreshInProgress.delete(key)
        if (error?.name === 'AbortError') return null
        throw error
      })

    req.promise = promise
    return promise
  }

  function abortRequest(key: ResourceKey) {
    const req = getRequest(key)
    if (req.abortController) {
      req.abortController.abort()
      req.abortController = null
    }
    req.promise = null
    req.active = false
    state.refreshInProgress.delete(key)
  }

  function startPolling(key: ResourceKey, intervalMs: number, fetcher: (signal: AbortSignal) => Promise<void>) {
    stopPolling(key)
    if (!state.tabVisible) return
    const timer = setInterval(async () => {
      if (!state.tabVisible) return
      try {
        await executeRefresh(key, fetcher)
      } catch { /* poll error swallowed */ }
    }, intervalMs)
    state.pollTimers.set(key, timer)
  }

  function stopPolling(key: ResourceKey) {
    const timer = state.pollTimers.get(key)
    if (timer) clearInterval(timer)
    state.pollTimers.delete(key)
  }

  function stopAllPolling() {
    for (const key of state.pollTimers.keys()) stopPolling(key)
  }

  function resumePolling() {
    if (state.tabVisible) return
    state.tabVisible = true
  }

  function pausePolling() {
    state.tabVisible = false
    stopAllPolling()
  }

  function getActiveRequestCount(): number {
    return state.refreshInProgress.size
  }

  function setManualCooldown(seconds: number) {
    state.manualCooldownUntil = Date.now() + seconds * 1000
    cooldownSeconds.value = seconds
    if (cooldownTimer) clearInterval(cooldownTimer)
    cooldownTimer = setInterval(() => {
      const remaining = Math.max(0, Math.ceil((state.manualCooldownUntil - Date.now()) / 1000))
      cooldownSeconds.value = remaining
      if (remaining <= 0 && cooldownTimer) {
        clearInterval(cooldownTimer)
        cooldownTimer = null
      }
    }, 1000)
  }

  function clearCooldown() {
    state.manualCooldownUntil = 0
    cooldownSeconds.value = 0
    if (cooldownTimer) clearInterval(cooldownTimer)
    cooldownTimer = null
  }

  function updateRateLimit(rateLimit: FootballDataRateLimitState | null) {
    state.rateLimit = rateLimit
    if (rateLimit?.available != null && rateLimit.available <= 1) {
      setManualCooldown(Math.max(10, rateLimit.retryAfterSeconds || 60))
    }
  }

  const isRateLimited = computed(() => {
    if (!state.rateLimit) return false
    return (state.rateLimit.available != null && state.rateLimit.available <= 1) || state.rateLimit.retryAfterSeconds != null
  })

  onMounted(() => {
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) pausePolling()
      else resumePolling()
    })
  })

  onUnmounted(() => {
    if (cooldownTimer) clearInterval(cooldownTimer)
  })

  return {
    state,
    canRefresh,
    executeRefresh,
    abortRequest,
    startPolling,
    stopPolling,
    stopAllPolling,
    pausePolling,
    resumePolling,
    getActiveRequestCount,
    setManualCooldown,
    clearCooldown,
    updateRateLimit,
    isRateLimited,
    cooldownSeconds,
  }
}
