import { FootballDataError, normalizeFootballDataError } from './footballDataErrors'

export interface FootballDataClientOptions {
  signal?: AbortSignal
  timeoutMs?: number
}

export interface FootballDataRateLimitState {
  available: number | null
  availablePerMinute: number | null
  resetAt: string | null
  retryAfterSeconds: number | null
  throttledUntil: string | null
  lastStatus: number | null
  lastUpdatedAt: string | null
}

const requestDedup = new Map<string, Promise<any>>()
let throttle = Promise.resolve()
let blockedUntilMs = 0
const minRequestGapMs = 6_100
const rateState: FootballDataRateLimitState = {
  available: null,
  availablePerMinute: null,
  resetAt: null,
  retryAfterSeconds: null,
  throttledUntil: null,
  lastStatus: null,
  lastUpdatedAt: null,
}

function runtime() {
  const config = useRuntimeConfig()
  const token = String(config.footballDataApiToken || '')
  const baseUrl = String(config.footballDataBaseUrl || 'https://api.football-data.org/v4')
  const competition = String(config.footballDataCompetition || 'WC')
  if (!token) throw new FootballDataError('PROVIDER_NOT_CONFIGURED', 'FOOTBALL_DATA_API_TOKEN is missing.', 500)
  return { token, baseUrl, competition }
}

function runtimeIdsOnly() {
  const config = useRuntimeConfig()
  return {
    baseUrl: String(config.footballDataBaseUrl || 'https://api.football-data.org/v4'),
    competition: String(config.footballDataCompetition || 'WC'),
  }
}

function configured() {
  return Boolean(useRuntimeConfig().footballDataApiToken)
}

function abortSignal(timeoutMs: number, signal?: AbortSignal) {
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), timeoutMs)
  if (signal) {
    if (signal.aborted) controller.abort()
    else signal.addEventListener('abort', () => controller.abort(), { once: true })
  }
  return { signal: controller.signal, clear: () => clearTimeout(timer) }
}

function clean(query: Record<string, unknown>) {
  return Object.fromEntries(Object.entries(query).filter(([, value]) => value !== undefined && value !== null && value !== ''))
}

function parseHeaderNumber(value: string | null | undefined) {
  if (value == null) return null
  const parsed = Number(value)
  return Number.isFinite(parsed) ? parsed : null
}

function headerValue(headers: Headers, ...names: string[]) {
  for (const name of names) {
    const value = headers.get(name)
    if (value != null) return value
  }
  return null
}

function updateRateState(headers: Headers, status: number) {
  const available = parseHeaderNumber(headerValue(headers, 'x-requestsavailable', 'x-requests-available', 'x-requestsavailable-min', 'x-requests-available-minute'))
  const availablePerMinute = parseHeaderNumber(headerValue(headers, 'x-requests-available-minute', 'x-requestsavailable-minute'))
  const resetHeader = headerValue(headers, 'x-requestcounter-reset', 'x-request-counter-reset', 'x-requests-reset', 'x-reset-at')
  const retryAfter = parseHeaderNumber(headerValue(headers, 'retry-after'))
  const now = Date.now()
  if (available != null) rateState.available = available
  if (availablePerMinute != null) rateState.availablePerMinute = availablePerMinute
  rateState.lastStatus = status
  rateState.lastUpdatedAt = new Date().toISOString()

  let nextBlockMs = 0
  if (retryAfter != null && status === 429) nextBlockMs = now + retryAfter * 1000
  if (resetHeader) {
    const resetAtMs = Number.isFinite(Number(resetHeader)) ? Number(resetHeader) * 1000 : Date.parse(resetHeader)
    if (Number.isFinite(resetAtMs)) {
      rateState.resetAt = new Date(resetAtMs).toISOString()
      if (available != null && available <= 1) nextBlockMs = Math.max(nextBlockMs, resetAtMs)
      if (availablePerMinute != null && availablePerMinute <= 1) nextBlockMs = Math.max(nextBlockMs, resetAtMs)
    }
  }
  if (nextBlockMs > now) {
    blockedUntilMs = Math.max(blockedUntilMs, nextBlockMs)
    rateState.throttledUntil = new Date(blockedUntilMs).toISOString()
  }
}

async function waitForRateLimitSlot() {
  throttle = throttle.then(async () => {
    const wait = Math.max(0, Math.max(blockedUntilMs - Date.now(), minRequestGapMs))
    if (wait) await new Promise(resolve => setTimeout(resolve, wait))
  })
  return throttle
}

export async function footballDataRequest<T>(path: string, query: Record<string, unknown> = {}, options: FootballDataClientOptions = {}): Promise<T> {
  const { token, baseUrl } = runtime()
  const safeQuery = clean(query)
  const dedupeKey = `${path}:${JSON.stringify(safeQuery)}`
  const pending = requestDedup.get(dedupeKey) as Promise<T> | undefined
  if (pending) return pending

  const request = (async () => {
    const timeout = abortSignal(options.timeoutMs || 15_000, options.signal)
    const startedAt = Date.now()
    try {
      await waitForRateLimitSlot()
      if (import.meta.dev) console.info('[football-data]', { path, query: safeQuery })
      const response = await $fetch.raw<T>(`${baseUrl.replace(/\/$/, '')}${path}`, {
        method: 'GET',
        query: safeQuery,
        headers: { 'X-Auth-Token': token },
        signal: timeout.signal,
      })
      updateRateState(response.headers, response.status)
      if (response.status === 429) {
        const retryAfter = parseHeaderNumber(response.headers.get('retry-after'))
        throw new FootballDataError('RATE_LIMITED', 'football-data.org rate limit reached.', 429, { retryAfter })
      }
      if (import.meta.dev) console.info('[football-data:ok]', { path, status: response.status, ms: Date.now() - startedAt })
      return response._data as T
    } catch (error) {
      const anyError = error as any
      const responseHeaders: Headers | undefined = anyError?.response?.headers
      const responseStatus: number | undefined = anyError?.response?.status
      if (responseHeaders && responseStatus) updateRateState(responseHeaders, responseStatus)
      const retryAfter = parseHeaderNumber(responseHeaders ? headerValue(responseHeaders, 'retry-after') : null)
      if (responseStatus === 429 && retryAfter != null) {
        blockedUntilMs = Math.max(blockedUntilMs, Date.now() + retryAfter * 1000)
        rateState.retryAfterSeconds = retryAfter
        rateState.throttledUntil = new Date(blockedUntilMs).toISOString()
      }
      throw normalizeFootballDataError(error)
    } finally {
      timeout.clear()
    }
  })().finally(() => requestDedup.delete(dedupeKey))

  requestDedup.set(dedupeKey, request)
  return request
}

export async function verifyFootballDataCompetition(options: FootballDataClientOptions = {}) {
  const { competition } = footballDataIds()
  return footballDataRequest<any>(`/competitions/${competition}`, {}, options)
}

export function footballDataIds() {
  const { competition } = runtimeIdsOnly()
  return { competition }
}

export function footballDataConfigured() {
  return configured()
}

export function footballDataRateLimitState() {
  return { ...rateState }
}
