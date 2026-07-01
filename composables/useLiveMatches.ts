export function useLiveMatches() {
  const store = useWorldCupStore()
  let timer: ReturnType<typeof setInterval> | null = null
  let running = false

  function stop() {
    if (timer) clearInterval(timer)
    timer = null
  }

  function start() {
    stop()
    if (typeof document !== 'undefined' && document.hidden) return
    const interval = store.liveMatches.length || store.todayMatches.length ? 60_000 : 0
    if (!interval) return
    timer = setInterval(refresh, interval)
  }

  async function refresh() {
    if (running) return
    running = true
    try { await store.refreshLiveMatches() }
    finally { running = false; start() }
  }

  function handleVisibilityChange() {
    if (document.hidden) stop()
    else refresh()
  }

  onMounted(() => {
    start()
    document.addEventListener('visibilitychange', handleVisibilityChange)
  })
  onUnmounted(() => {
    stop()
    document.removeEventListener('visibilitychange', handleVisibilityChange)
  })
  watch(() => [store.liveMatches.length, store.todayMatches.length], start)
  return { liveMatches: computed(() => store.liveMatches), refreshLiveMatches: store.refreshLiveMatches }
}
