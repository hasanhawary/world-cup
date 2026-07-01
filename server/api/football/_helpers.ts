import { cachedServerRequest, footballDataTtl, getCachedEgyptTeamId, setCachedEgyptTeamId } from '../../utils/footballDataCache'
import { footballDataIds, footballDataRequest, verifyFootballDataCompetition } from '../../utils/footballDataClient'
import { FootballDataError } from '../../utils/footballDataErrors'
import { buildGroupsFromStandings, enrichFixtureGroups, mapFootballDataFixture, mapFootballDataStanding, normalizeBootstrap, resolveEgyptTeam, teamsFromFixturesAndStandings } from '../../utils/footballDataMapper'
import type { Match, Standing, Team } from '~/services/football/footballTypes'

export function cairoToday() {
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'Africa/Cairo', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date())
}

export async function fetchCompetition(options: { force?: boolean; signal?: AbortSignal } = {}) {
  const { competition } = footballDataIds()
  return cachedServerRequest('competition', footballDataTtl.competition, async () => verifyFootballDataCompetition({ signal: options.signal }), { force: options.force, staleOnError: true })
}

export async function fetchWorldCupFixtures(options: { force?: boolean; page?: number; date?: string; dateFrom?: string; dateTo?: string; teamId?: string; group?: string; stage?: string; status?: string; signal?: AbortSignal } = {}) {
  const { competition } = footballDataIds()
  const cacheKey = options.date ? `fixtures:date:${options.date}` : options.dateFrom || options.dateTo || options.teamId || options.group || options.stage || options.status || options.page ? `fixtures:filtered:${JSON.stringify(options)}` : 'fixtures:all'
  const ttl = options.date === cairoToday() ? footballDataTtl.today : footballDataTtl.fixtures

  return cachedServerRequest(cacheKey, ttl, async () => {
    const query: Record<string, unknown> = {}
    if (options.date) {
      query.dateFrom = options.date
      query.dateTo = options.date
    }
    if (options.dateFrom) query.dateFrom = options.dateFrom
    if (options.dateTo) query.dateTo = options.dateTo
    const raw = await footballDataRequest<any>(`/competitions/${competition}/matches`, query, { signal: options.signal })
    let fixtures = (raw.matches || []).map(mapFootballDataFixture)
    if (options.teamId) fixtures = fixtures.filter((fixture: Match) => fixture.homeTeam.id === options.teamId || fixture.awayTeam.id === options.teamId)
    if (options.group) fixtures = fixtures.filter((fixture: Match) => fixture.group === String(options.group).toUpperCase())
    if (options.stage) fixtures = fixtures.filter((fixture: Match) => fixture.stage === options.stage)
    if (options.status) fixtures = fixtures.filter((fixture: Match) => fixture.status === options.status)
    return fixtures.sort((a: Match, b: Match) => new Date(a.utcDate).getTime() - new Date(b.utcDate).getTime())
  }, { force: options.force, staleOnError: true })
}

export async function fetchLiveFixtures(options: { force?: boolean; signal?: AbortSignal } = {}) {
  const { competition } = footballDataIds()
  return cachedServerRequest('fixtures:live', footballDataTtl.live, async () => {
    const raw = await footballDataRequest<any>(`/competitions/${competition}/matches`, {}, { signal: options.signal })
    return (raw.matches || []).map(mapFootballDataFixture).filter((fixture: Match) => fixture.status === 'LIVE' || fixture.status === 'HALFTIME')
  }, { force: options.force, staleOnError: true })
}

export async function fetchStandings(options: { force?: boolean; signal?: AbortSignal } = {}) {
  const { competition } = footballDataIds()
  return cachedServerRequest('standings', footballDataTtl.standings, async () => {
    const raw = await footballDataRequest<any>(`/competitions/${competition}/standings`, {}, { signal: options.signal })
    return (raw.standings || []).flatMap((standing: any) => mapFootballDataStanding(standing, standing.group)).sort((a: Standing, b: Standing) => a.group.localeCompare(b.group) || a.position - b.position)
  }, { force: options.force, staleOnError: true })
}

export async function resolveEgypt(teams?: Team[], fixtures?: Match[], standings?: Standing[]) {
  const cachedId = await getCachedEgyptTeamId()
  const allTeams = teams?.length ? teams : teamsFromFixturesAndStandings(fixtures || [], standings || [])
  const cachedTeam = cachedId ? allTeams.find(team => team.id === cachedId) : null
  if (cachedTeam) return cachedTeam
  const egypt = resolveEgyptTeam(allTeams)
  if (!egypt) throw new FootballDataError('MAPPING_FAILURE', 'Egypt team could not be resolved from football-data.org team data.', 502)
  await setCachedEgyptTeamId(egypt.id)
  return egypt
}

export async function fetchFixtureDetails(id: string, options: { force?: boolean; signal?: AbortSignal } = {}) {
  return cachedServerRequest(`fixture:${id}`, footballDataTtl.fixture, async () => {
    const raw = await footballDataRequest<any>(`/matches/${id}`, {}, { signal: options.signal })
    if (!raw?.id) throw new FootballDataError('NO_FIXTURES', `football-data.org returned no fixture for id ${id}.`, 404)
    const fixture = mapFootballDataFixture(raw)
    return {
      fixture,
      events: [],
      statistics: [],
      lineups: [],
      referee: null,
      broadcasters: [],
      fetchedAt: new Date().toISOString(),
      source: 'football-data.org' as const,
    }
  }, { force: options.force, staleOnError: true })
}

export async function fetchBootstrap(options: { force?: boolean; signal?: AbortSignal } = {}) {
  const { competition } = footballDataIds()
  const [fixturesResult, liveResult, standingsResult] = await Promise.all([
    fetchWorldCupFixtures(options),
    fetchLiveFixtures(options),
    fetchStandings(options),
  ])
  const standings = standingsResult.value
  const fixtures = enrichFixtureGroups(fixturesResult.value, standings)
  const liveFixtures = enrichFixtureGroups(liveResult.value, standings)
  const teams = teamsFromFixturesAndStandings(fixtures, standings)
  const egyptTeam = await resolveEgypt(teams, fixtures, standings).catch(() => null)
  const egyptFixtures = egyptTeam ? fixtures.filter(fixture => fixture.homeTeam.id === egyptTeam.id || fixture.awayTeam.id === egyptTeam.id) : []
  const fetchedAt = new Date().toISOString()
  return normalizeBootstrap({ fixtures, liveFixtures, standings, egyptTeam, egyptFixtures, fetchedAt, competition })
}

export function buildGroups(standings: Standing[]) {
  return buildGroupsFromStandings(standings)
}
