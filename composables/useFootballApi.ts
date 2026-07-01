export function useFootballApi() {
  const store = useWorldCupStore()
  const controller = ref<AbortController | null>(null)
  async function refresh(force = false) {
    controller.value?.abort()
    controller.value = new AbortController()
    await store.loadAllData(force)
  }
  onUnmounted(() => controller.value?.abort())
  return { refresh, state: computed(() => store.dataState), lastUpdated: computed(() => store.lastUpdated), message: computed(() => store.dataMessage) }
}
