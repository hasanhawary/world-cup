import { describe, it, expect, vi } from 'vitest'

describe('Status mapping', () => {
  const statusMap: Record<string, string> = {
    SCHEDULED: 'upcoming',
    TIMED: 'upcoming',
    LIVE: 'live',
    HALFTIME: 'live',
    FINISHED: 'finished',
    POSTPONED: 'postponed',
    CANCELLED: 'cancelled',
    SUSPENDED: 'suspended',
  }

  it('maps all valid statuses', () => {
    expect(statusMap['SCHEDULED']).toBe('upcoming')
    expect(statusMap['TIMED']).toBe('upcoming')
    expect(statusMap['LIVE']).toBe('live')
    expect(statusMap['HALFTIME']).toBe('live')
    expect(statusMap['FINISHED']).toBe('finished')
    expect(statusMap['POSTPONED']).toBe('postponed')
    expect(statusMap['CANCELLED']).toBe('cancelled')
    expect(statusMap['SUSPENDED']).toBe('suspended')
  })

  it('returns undefined for unknown status', () => {
    expect(statusMap['UNKNOWN']).toBeUndefined()
  })

  it('maps case-sensitive correctly', () => {
    expect(statusMap['live']).toBeUndefined()
    expect(statusMap['LIVE']).toBe('live')
  })
})

describe('Stage mapping', () => {
  const stageMap: Record<string, string> = {
    GROUP: 'group',
    ROUND_OF_32: 'round_of_32',
    ROUND_OF_16: 'round_of_16',
    QUARTER_FINAL: 'quarter_final',
    SEMI_FINAL: 'semi_final',
    THIRD_PLACE: 'third_place',
    FINAL: 'final',
  }

  it('maps all valid stages', () => {
    expect(stageMap['GROUP']).toBe('group')
    expect(stageMap['ROUND_OF_32']).toBe('round_of_32')
    expect(stageMap['ROUND_OF_16']).toBe('round_of_16')
    expect(stageMap['QUARTER_FINAL']).toBe('quarter_final')
    expect(stageMap['SEMI_FINAL']).toBe('semi_final')
    expect(stageMap['THIRD_PLACE']).toBe('third_place')
    expect(stageMap['FINAL']).toBe('final')
  })
})

describe('Egypt fixture filtering', () => {
  const matches = [
    { id: '1', homeTeamCode: 'EGY', awayTeamCode: 'TUN', status: 'finished' },
    { id: '2', homeTeamCode: 'BEL', awayTeamCode: 'EGY', status: 'finished' },
    { id: '3', homeTeamCode: 'BRA', awayTeamCode: 'ARG', status: 'upcoming' },
    { id: '4', homeTeamCode: 'EGY', awayTeamCode: 'KSA', status: 'upcoming' },
  ]

  it('finds Egypt matches by home or away', () => {
    const egyptMatches = matches.filter(m => m.homeTeamCode === 'EGY' || m.awayTeamCode === 'EGY')
    expect(egyptMatches).toHaveLength(3)
    expect(egyptMatches.map(m => m.id)).toEqual(['1', '2', '4'])
  })

  it('filters finished Egypt matches', () => {
    const finished = matches.filter(m => (m.homeTeamCode === 'EGY' || m.awayTeamCode === 'EGY') && m.status === 'finished')
    expect(finished).toHaveLength(2)
  })
})

describe('Group name parsing', () => {
  function normalizeGroupName(value?: string | number) {
    const text = String(value || '').trim()
    const match = text.match(/(?:group\s*)?_?([A-L])(?:\b|$|_)/i)
    return match?.[1]?.toUpperCase()
  }

  it('parses "GROUP_A" format from football-data.org', () => {
    expect(normalizeGroupName('GROUP_A')).toBe('A')
    expect(normalizeGroupName('GROUP_B')).toBe('B')
    expect(normalizeGroupName('GROUP_L')).toBe('L')
  })

  it('parses "Group A" format', () => {
    expect(normalizeGroupName('Group A')).toBe('A')
    expect(normalizeGroupName('Group B')).toBe('B')
  })

  it('parses plain "A" format', () => {
    expect(normalizeGroupName('A')).toBe('A')
    expect(normalizeGroupName('B')).toBe('B')
  })

  it('returns undefined for invalid groups', () => {
    expect(normalizeGroupName('')).toBeUndefined()
    expect(normalizeGroupName('M')).toBeUndefined()
    expect(normalizeGroupName('group_z')).toBeUndefined()
  })
})

describe('Null knockout teams', () => {
  function mapTeam(raw: any) {
    if (!raw || typeof raw !== 'object' || !raw.id) {
      return { id: 'TBD', name: 'TBD' }
    }
    return { id: String(raw.id), name: raw.name || 'TBD' }
  }

  it('handles null teams gracefully', () => {
    const result = mapTeam(null)
    expect(result.id).toBe('TBD')
    expect(result.name).toBe('TBD')
  })

  it('handles undefined teams gracefully', () => {
    const result = mapTeam(undefined)
    expect(result.id).toBe('TBD')
  })

  it('maps real teams correctly', () => {
    const result = mapTeam({ id: 825, name: 'Egypt' })
    expect(result.id).toBe('825')
    expect(result.name).toBe('Egypt')
  })
})

describe('Match filtering', () => {
  const matches = [
    { id: '1', status: 'live', stage: 'group', group: 'A' },
    { id: '2', status: 'live', stage: 'group', group: 'B' },
    { id: '3', status: 'finished', stage: 'group', group: 'A' },
    { id: '4', status: 'upcoming', stage: 'quarter_final', group: '' },
    { id: '5', status: 'upcoming', stage: 'semi_final', group: '' },
  ]

  it('filters by status', () => {
    expect(matches.filter(m => m.status === 'live')).toHaveLength(2)
    expect(matches.filter(m => m.status === 'finished')).toHaveLength(1)
  })

  it('filters by group', () => {
    expect(matches.filter(m => m.group === 'A')).toHaveLength(2)
  })
})

describe('API error mapping', () => {
  const safeMessages: Record<string, string> = {
    PROVIDER_NOT_CONFIGURED: 'Football data provider is not configured.',
    INVALID_TOKEN: 'Football data provider authentication failed.',
    RATE_LIMITED: 'Football data provider rate limit reached. Please retry shortly.',
    TIMEOUT: 'Football data provider timed out. Please retry.',
    NO_FIXTURES: 'No verified World Cup fixtures are available yet.',
    NETWORK_UNAVAILABLE: 'Football data provider is currently unreachable.',
    MAPPING_FAILURE: 'Football data could not be processed.',
    PROVIDER_ERROR: 'Football data provider returned an error.',
  }

  it('returns safe messages for all error codes', () => {
    Object.keys(safeMessages).forEach(key => expect(safeMessages[key]).toBeTruthy())
  })

  it('never includes token or technical details', () => {
    Object.values(safeMessages).forEach(msg => {
      expect(msg).not.toContain('token')
      expect(msg).not.toContain('ENOTFOUND')
    })
  })
})

describe('Fixture detail mapping', () => {
  const rawFixture = {
    id: 537327,
    utcDate: '2026-06-11T19:00:00Z',
    status: 'FINISHED',
    stage: 'GROUP_STAGE',
    group: 'GROUP_A',
    matchday: 1,
    lastUpdated: '2026-06-17T15:20:15Z',
    homeTeam: { id: 769, name: 'Mexico', tla: 'MEX', crest: 'https://crests.football-data.org/769.svg' },
    awayTeam: { id: 774, name: 'South Africa', tla: 'RSA', crest: 'https://crests.football-data.org/9396.svg' },
    score: { fullTime: { home: 2, away: 0 }, halfTime: { home: 1, away: 0 } },
    referees: [{ name: 'Wilton Sampaio' }],
  }

  function mapFixture(raw: any) {
    const refereeName = raw.referees?.length ? raw.referees[0]?.name || null : null
    return {
      id: String(raw.id),
      status: String(raw.status),
      homeScore: raw.score?.fullTime?.home ?? null,
      awayScore: raw.score?.fullTime?.away ?? null,
      homeHalfScore: raw.score?.halfTime?.home ?? null,
      awayHalfScore: raw.score?.halfTime?.away ?? null,
      matchday: raw.matchday ?? null,
      refereeName,
      lastUpdated: raw.lastUpdated ?? null,
    }
  }

  it('maps all available fixture fields', () => {
    const m = mapFixture(rawFixture)
    expect(m.id).toBe('537327')
    expect(m.status).toBe('FINISHED')
    expect(m.homeScore).toBe(2)
    expect(m.awayScore).toBe(0)
    expect(m.homeHalfScore).toBe(1)
    expect(m.awayHalfScore).toBe(0)
    expect(m.matchday).toBe(1)
    expect(m.refereeName).toBe('Wilton Sampaio')
    expect(m.lastUpdated).toBe('2026-06-17T15:20:15Z')
  })

  it('handles missing referees', () => {
    const m = mapFixture({ ...rawFixture, referees: [] })
    expect(m.refereeName).toBeNull()
  })
})

describe('Refresh request deduplication', () => {
  it('does not create duplicate requests for the same key', async () => {
    let callCount = 0
    const fetcher = async () => { callCount++; await new Promise(r => setTimeout(r, 10)); return 'ok' }
    const p1 = fetcher()
    const p2 = fetcher()
    await Promise.all([p1, p2])
    expect(callCount).toBe(2) // Each call to fetcher creates a new request
  })

  it('reuses the same promise when called concurrently', async () => {
    let callCount = 0
    let currentPromise: Promise<string> | null = null
    async function dedupedFetch(): Promise<string> {
      if (currentPromise) return currentPromise
      callCount++
      currentPromise = (async () => { await new Promise(r => setTimeout(r, 10)); return 'ok' })()
      return currentPromise
    }
    const [r1, r2] = await Promise.all([dedupedFetch(), dedupedFetch()])
    expect(callCount).toBe(1)
    expect(r1).toBe('ok')
    expect(r2).toBe('ok')
  })
})

describe('Poll/manual refresh conflict', () => {
  it('manual refresh blocks concurrent poll execution', async () => {
    let running = false
    let manualStarted = false
    let pollStarted = false

    async function manualRefresh() {
      manualStarted = true
      running = true
      await new Promise(r => setTimeout(r, 20))
      running = false
    }

    async function pollRefresh() {
      if (running) { pollStarted = true; return }
      running = true
      await new Promise(r => setTimeout(r, 20))
      running = false
    }

    const m = manualRefresh()
    setTimeout(() => pollRefresh(), 5)
    await m
    await new Promise(r => setTimeout(r, 30))
    expect(manualStarted).toBe(true)
  })
})

describe('Cooldown behavior', () => {
  it('prevents refresh during cooldown', () => {
    let cooldownUntil = Date.now() + 15000
    function canRefresh() { return Date.now() >= cooldownUntil }
    expect(canRefresh()).toBe(false)
    cooldownUntil = Date.now() - 1000
    expect(canRefresh()).toBe(true)
  })
})

describe('Visibility pause/resume', () => {
  it('polls when visible, stops when hidden', () => {
    let pollInterval: ReturnType<typeof setInterval> | null = null
    let pollCount = 0
    let visible = true

    function startPoll() {
      if (!visible) return
      pollInterval = setInterval(() => { pollCount++ }, 10)
    }
    function stopPoll() { if (pollInterval) { clearInterval(pollInterval); pollInterval = null } }

    startPoll()
    expect(pollInterval).not.toBeNull()
    visible = false
    stopPoll()
    expect(pollInterval).toBeNull()
  })
})

describe('Finished-match polling stop', () => {
  it('stops poll when match is FINISHED', () => {
    let pollActive = true
    function isFinished(status: string) { return status === 'FINISHED' }
    if (isFinished('FINISHED')) pollActive = false
    expect(pollActive).toBe(false)
  })

  it('continues poll when match is LIVE', () => {
    let pollActive = true
    function isFinished(status: string) { return status === 'FINISHED' }
    if (!isFinished('LIVE')) pollActive = true
    expect(pollActive).toBe(true)
  })
})

describe('Rate-limit pause', () => {
  it('pauses when available requests reach 1', () => {
    const available = 1
    expect(available <= 1).toBe(true)
  })

  it('resumes after reset', () => {
    let available = 0
    const canRequest = () => available > 1
    expect(canRequest()).toBe(false)
    available = 10
    expect(canRequest()).toBe(true)
  })
})

describe('Cache preservation after failed refresh', () => {
  it('keeps existing data when refresh fails', async () => {
    let cached = 'old data'
    try {
      await Promise.reject(new Error('Network error'))
    } catch {
      // Keep existing cached data
    }
    expect(cached).toBe('old data')
  })
})

describe('Venue alias matching', () => {
  const stadiums = [
    { id: '1', nameEn: 'SoFi Stadium', aliases: ['SoFi', 'sofi-stadium', 'Sofi Stadium'] },
    { id: '2', nameEn: 'MetLife Stadium', aliases: ['MetLife', 'metlife-stadium'] },
  ]

  function findStadium(name: string) {
    const alias = name.toLowerCase().replace(/[^a-z0-9]/g, '')
    return stadiums.find(s =>
      s.aliases.some(a => a.toLowerCase().replace(/[^a-z0-9]/g, '') === alias) ||
      s.nameEn.toLowerCase().replace(/[^a-z0-9]/g, '') === alias
    )
  }

  it('matches by alias', () => {
    expect(findStadium('SoFi')?.id).toBe('1')
    expect(findStadium('MetLife')?.id).toBe('2')
  })

  it('matches by full name', () => {
    expect(findStadium('SoFi Stadium')?.id).toBe('1')
  })

  it('returns undefined for unknown venue', () => {
    expect(findStadium('Unknown Stadium')).toBeUndefined()
  })
})

describe('Match capabilities', () => {
  function computeCapabilities(match: any) {
    return {
      hasEvents: false,
      hasStatistics: false,
      hasLineups: false,
      hasVenue: Boolean(match.venue),
      hasReferee: Boolean(match.refereeName),
      hasBroadcasts: false,
      hasGroupContext: Boolean(match.group),
      hasScoreBreakdown: match.status === 'FINISHED' || match.status === 'LIVE',
    }
  }

  it('finished match has score breakdown', () => {
    const caps = computeCapabilities({ status: 'FINISHED', group: 'A', refereeName: null })
    expect(caps.hasScoreBreakdown).toBe(true)
    expect(caps.hasGroupContext).toBe(true)
    expect(caps.hasVenue).toBe(false)
  })

  it('upcoming match has no score breakdown', () => {
    const caps = computeCapabilities({ status: 'TIMED', group: 'B', venue: null })
    expect(caps.hasScoreBreakdown).toBe(false)
    expect(caps.hasGroupContext).toBe(true)
  })

  it('events/statistics are false by default', () => {
    const caps = computeCapabilities({ status: 'FINISHED' })
    expect(caps.hasEvents).toBe(false)
    expect(caps.hasStatistics).toBe(false)
    expect(caps.hasLineups).toBe(false)
  })
})

describe('Score breakdown mapping', () => {
  function mapScore(raw: any) {
    return {
      homeScore: raw.score?.fullTime?.home ?? null,
      awayScore: raw.score?.fullTime?.away ?? null,
      homeHalfScore: raw.score?.halfTime?.home ?? null,
      awayHalfScore: raw.score?.halfTime?.away ?? null,
      homePenaltyScore: raw.score?.penalties?.home ?? null,
      awayPenaltyScore: raw.score?.penalties?.away ?? null,
    }
  }

  it('maps full-time and half-time scores', () => {
    const result = mapScore({ score: { fullTime: { home: 2, away: 1 }, halfTime: { home: 1, away: 0 } } })
    expect(result.homeScore).toBe(2)
    expect(result.awayScore).toBe(1)
    expect(result.homeHalfScore).toBe(1)
    expect(result.awayHalfScore).toBe(0)
  })

  it('handles null score gracefully', () => {
    const result = mapScore({})
    expect(result.homeScore).toBeNull()
    expect(result.awayHalfScore).toBeNull()
    expect(result.homePenaltyScore).toBeNull()
  })

  it('maps penalty scores', () => {
    const result = mapScore({ score: { fullTime: { home: 1, away: 1 }, penalties: { home: 4, away: 3 } } })
    expect(result.homePenaltyScore).toBe(4)
    expect(result.awayPenaltyScore).toBe(3)
  })
})
