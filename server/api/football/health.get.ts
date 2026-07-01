import { fetchCompetition, fetchLiveFixtures, fetchStandings, fetchWorldCupFixtures, resolveEgypt } from './_helpers'
import { serverCacheDiagnostics } from '../../utils/footballDataCache'
import { footballDataConfigured, footballDataIds, footballDataRateLimitState } from '../../utils/footballDataClient'
import { publicFootballDataError } from '../../utils/footballDataErrors'
import { teamsFromFixturesAndStandings } from '../../utils/footballDataMapper'

export default defineEventHandler(async () => {
  const ids = footballDataIds()
  const cache = await serverCacheDiagnostics()
  if (!footballDataConfigured()) {
    return {
      configured: false,
      provider: 'football-data.org',
      competition: ids.competition,
      authentication: 'missing-token',
      fixturesAvailable: false,
      standingsAvailable: false,
      egyptResolved: false,
      fixtureCount: 0,
      lastSuccessfulRequestAt: cache.lastSuccessfulRequestAt,
    }
  }

  try {
    const competition = await fetchCompetition()
    const [fixtures, standings] = await Promise.all([
      fetchWorldCupFixtures(),
      fetchStandings(),
    ])
    const [live, today] = await Promise.all([
      fetchLiveFixtures().catch(() => ({ value: [] } as any)),
      fetchWorldCupFixtures({ date: new Intl.DateTimeFormat('en-CA', { timeZone: 'Africa/Cairo', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date()) }).catch(() => ({ value: [] } as any)),
    ])
    if (!competition.value?.code && !competition.value?.id) throw new Error('football-data.org returned an empty competition response.')
    if (!fixtures.value.length) throw new Error('football-data.org returned an empty matches response.')
    const teams = teamsFromFixturesAndStandings(fixtures.value, standings.value)
    const egypt = await resolveEgypt(teams, fixtures.value, standings.value).catch(() => null)
    const egyptFixtureCount = egypt ? fixtures.value.filter(fixture => fixture.homeTeam.id === egypt.id || fixture.awayTeam.id === egypt.id).length : 0
    const sample = fixtures.value[0] || null
    const refreshedCache = await serverCacheDiagnostics()
    return {
      configured: true,
      provider: 'football-data.org',
      competition: ids.competition,
      authentication: 'ok',
      fixturesAvailable: fixtures.value.length > 0,
      standingsAvailable: standings.value.length > 0,
      egyptResolved: Boolean(egypt),
      fixtureCount: fixtures.value.length,
      todayFixtureCount: today.value.length,
      liveFixtureCount: live.value.length,
      standingsGroupCount: new Set(standings.value.map(row => row.group).filter(Boolean)).size,
      egyptTeamId: egypt?.id || null,
      egyptFixtureCount,
      sampleFixtureId: sample?.id || null,
      sampleFixtureStatus: sample?.status || null,
      rateLimit: footballDataRateLimitState(),
      lastSuccessfulRequestAt: refreshedCache.lastSuccessfulRequestAt,
    }
  } catch (error) {
    const normalized = publicFootballDataError(error, import.meta.dev)
    return {
      configured: true,
      provider: 'football-data.org',
      competition: ids.competition,
      authentication: normalized.body.error === 'INVALID_TOKEN' ? 'failed' : 'unknown',
      fixturesAvailable: false,
      standingsAvailable: false,
      egyptResolved: false,
      fixtureCount: 0,
      error: normalized.body,
      lastSuccessfulRequestAt: cache.lastSuccessfulRequestAt,
    }
  }
})
