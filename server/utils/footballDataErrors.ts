export type FootballDataErrorCode =
  | 'PROVIDER_NOT_CONFIGURED'
  | 'INVALID_TOKEN'
  | 'RATE_LIMITED'
  | 'TIMEOUT'
  | 'NO_FIXTURES'
  | 'NETWORK_UNAVAILABLE'
  | 'MAPPING_FAILURE'
  | 'PROVIDER_ERROR'

export class FootballDataError extends Error {
  code: FootballDataErrorCode
  statusCode: number
  details?: unknown

  constructor(code: FootballDataErrorCode, message: string, statusCode = 500, details?: unknown) {
    super(message)
    this.name = 'FootballDataError'
    this.code = code
    this.statusCode = statusCode
    this.details = redactToken(details)
  }
}

export function normalizeFootballDataError(error: unknown): FootballDataError {
  if (error instanceof FootballDataError) return error
  const anyError = error as any
  const status = anyError?.response?.status || anyError?.status || anyError?.statusCode
  const data = redactToken(anyError?.data || anyError?.response?._data)
  const message = String((data as any)?.message || anyError?.message || 'football-data.org request failed')

  if (anyError?.name === 'AbortError') return new FootballDataError('TIMEOUT', 'football-data.org request timed out.', 504, data)
  if (status === 401 || status === 403) return new FootballDataError('INVALID_TOKEN', message, status, data)
  if (status === 429) return new FootballDataError('RATE_LIMITED', message, 429, data)
  if (!status && /fetch failed|network|ENOTFOUND|ECONNRESET/i.test(message)) return new FootballDataError('NETWORK_UNAVAILABLE', 'Network unavailable while contacting football-data.org.', 503, data)
  return new FootballDataError('PROVIDER_ERROR', message, status || 500, data)
}

export function publicFootballDataError(error: unknown, dev: boolean) {
  const normalized = normalizeFootballDataError(error)
  return {
    statusCode: normalized.statusCode,
    body: {
      error: normalized.code,
      message: dev ? normalized.message : safeMessage(normalized.code),
      details: dev ? normalized.details : undefined,
    },
  }
}

function safeMessage(code: FootballDataErrorCode) {
  const messages: Record<FootballDataErrorCode, string> = {
    PROVIDER_NOT_CONFIGURED: 'Football data provider is not configured.',
    INVALID_TOKEN: 'Football data provider authentication failed.',
    RATE_LIMITED: 'Football data provider rate limit reached. Please retry shortly.',
    TIMEOUT: 'Football data provider timed out. Please retry.',
    NO_FIXTURES: 'No verified World Cup fixtures are available yet.',
    NETWORK_UNAVAILABLE: 'Football data provider is currently unreachable.',
    MAPPING_FAILURE: 'Football data could not be processed.',
    PROVIDER_ERROR: 'Football data provider returned an error.',
  }
  return messages[code]
}

function redactToken(value: unknown): unknown {
  if (typeof value === 'string') return value.replace(/X-Auth-Token:\s*[^\s]+/gi, 'X-Auth-Token: [redacted]').replace(/FOOTBALL_DATA_API_TOKEN=[^&\s]+/g, 'FOOTBALL_DATA_API_TOKEN=[redacted]')
  if (Array.isArray(value)) return value.map(redactToken)
  if (!value || typeof value !== 'object') return value
  return Object.fromEntries(Object.entries(value as Record<string, unknown>).map(([key, item]) => [/token|auth/i.test(key) ? [key, '[redacted]'] : [key, redactToken(item)]]))
}
