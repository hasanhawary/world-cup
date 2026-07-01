interface CacheEntry<T> {
  value: T
  savedAt: string
  ttlMs: number
}

const pending = new Map<string, Promise<unknown>>()

function key(name: string) {
  return `football-data:${name}`
}

export const footballDataTtl = {
  competition: 86400,
  fixtures: 300,
  today: 60,
  live: 60,
  standings: 300,
  teams: 300,
  fixture: 300,
}

export async function getServerCache<T>(name: string): Promise<{ value: T; savedAt: string; stale: boolean } | null> {
  const entry = await useStorage('cache').getItem<CacheEntry<T>>(key(name))
  if (!entry) return null
  const stale = Date.now() - new Date(entry.savedAt).getTime() > entry.ttlMs
  return { value: entry.value, savedAt: entry.savedAt, stale }
}

export async function setServerCache<T>(name: string, value: T, ttlSeconds: number) {
  const entry: CacheEntry<T> = { value, savedAt: new Date().toISOString(), ttlMs: ttlSeconds * 1000 }
  await useStorage('cache').setItem(key(name), entry)
  return entry
}

export async function cachedServerRequest<T>(name: string, ttlSeconds: number, loader: () => Promise<T>, options: { force?: boolean; staleOnError?: boolean } = {}) {
  const cached = await getServerCache<T>(name)
  if (cached && !cached.stale && !options.force) return { value: cached.value, cached: true, stale: false, savedAt: cached.savedAt }

  const pendingKey = key(name)
  const existing = pending.get(pendingKey) as Promise<T> | undefined
  if (existing) {
    const value = await existing
    return { value, cached: false, stale: false, savedAt: new Date().toISOString() }
  }

  const promise = loader().finally(() => pending.delete(pendingKey))
  pending.set(pendingKey, promise)
  try {
    const value = await promise
    const entry = await setServerCache(name, value, ttlSeconds)
    await setServerCache('last-successful-request-at', entry.savedAt, 86400)
    return { value, cached: false, stale: false, savedAt: entry.savedAt }
  } catch (error) {
    if (cached && options.staleOnError) return { value: cached.value, cached: true, stale: true, savedAt: cached.savedAt }
    throw error
  }
}

export async function serverCacheDiagnostics() {
  const keys = await useStorage('cache').getKeys('football-data')
  const last = await getServerCache<string>('last-successful-request-at')
  return { keys: keys.length, lastSuccessfulRequestAt: last?.value || null }
}

export async function getCachedEgyptTeamId() {
  const cached = await getServerCache<string>('egypt-team-id')
  return cached?.value || null
}

export async function setCachedEgyptTeamId(teamId: string) {
  await setServerCache('egypt-team-id', teamId, footballDataTtl.teams)
}
