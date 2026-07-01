interface CacheRecord<T> {
  savedAt: string
  value: T
}

export const footballCacheTtl = {
  fixtures: 5 * 60 * 1000,
  live: 25 * 1000,
  static: 24 * 60 * 60 * 1000,
}

const memoryCache = new Map<string, CacheRecord<unknown>>()
const pendingRequests = new Map<string, Promise<unknown>>()

function storageKey(key: string) {
  return `wc26:${key}`
}

function canUseStorage() {
  return typeof window !== 'undefined' && typeof window.localStorage !== 'undefined'
}

export function readFootballCache<T>(key: string, ttlMs?: number): { value: T; savedAt: string; stale: boolean } | null {
  const memory = memoryCache.get(key) as CacheRecord<T> | undefined
  let record = memory

  if (!record && canUseStorage()) {
    const raw = localStorage.getItem(storageKey(key))
    if (raw) {
      try {
        record = JSON.parse(raw) as CacheRecord<T>
        memoryCache.set(key, record)
      } catch {
        localStorage.removeItem(storageKey(key))
      }
    }
  }

  if (!record) return null
  const age = Date.now() - new Date(record.savedAt).getTime()
  return { value: record.value, savedAt: record.savedAt, stale: ttlMs !== undefined ? age > ttlMs : false }
}

export function writeFootballCache<T>(key: string, value: T): CacheRecord<T> {
  const record = { savedAt: new Date().toISOString(), value }
  memoryCache.set(key, record)
  if (canUseStorage()) localStorage.setItem(storageKey(key), JSON.stringify(record))
  return record
}

export async function dedupeRequest<T>(key: string, loader: () => Promise<T>): Promise<T> {
  const pending = pendingRequests.get(key) as Promise<T> | undefined
  if (pending) return pending
  const promise = loader().finally(() => pendingRequests.delete(key))
  pendingRequests.set(key, promise)
  return promise
}
