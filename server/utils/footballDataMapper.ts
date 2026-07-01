import type { Broadcaster, FootballDataSet, FootballStatus, Group, Match, MatchEvent, MatchStat, Stadium, Standing, Team } from '~/services/football/footballTypes'
import { FootballDataError } from './footballDataErrors'

const arabicTeamNames: Record<string, string> = {
  EGY: 'مصر', ARG: 'الأرجنتين', AUS: 'أستراليا', BEL: 'بلجيكا', BRA: 'البرازيل', CAN: 'كندا', COL: 'كولومبيا', CRO: 'كرواتيا', DEN: 'الدنمارك', ENG: 'إنجلترا', FRA: 'فرنسا', GER: 'ألمانيا', IRN: 'إيران', JPN: 'اليابان', KOR: 'كوريا الجنوبية', KSA: 'السعودية', MAR: 'المغرب', MEX: 'المكسيك', NED: 'هولندا', POR: 'البرتغال', QAT: 'قطر', SEN: 'السنغال', ESP: 'إسبانيا', SUI: 'سويسرا', TUN: 'تونس', URU: 'أوروغواي', USA: 'الولايات المتحدة'
}

const statusMap: Record<string, FootballStatus> = {
  SCHEDULED: 'SCHEDULED', TIMED: 'TIMED', IN_PLAY: 'LIVE', LIVE: 'LIVE', PAUSED: 'HALFTIME', FINISHED: 'FINISHED', POSTPONED: 'POSTPONED', SUSPENDED: 'SUSPENDED', CANCELED: 'CANCELLED', CANCELLED: 'CANCELLED', AWARDED: 'FINISHED'
}

function assertObject(value: any, label: string) {
  if (!value || typeof value !== 'object') throw new FootballDataError('MAPPING_FAILURE', `Malformed football-data.org ${label}.`, 502)
}

function slugify(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
}

function codeFromName(name: string, code?: string | null) {
  if (code) return code.toUpperCase()
  if (/egypt/i.test(name)) return 'EGY'
  return name.slice(0, 3).toUpperCase()
}

export function mapFootballDataTeam(raw: any, group?: string): Team {
  if (!raw || typeof raw !== 'object' || !raw.id) {
    return { id: 'TBD', code: 'TBD', slug: 'tbd', name: { en: 'TBD', ar: 'غير محدد' }, flagUrl: '', group, country: '' }
  }
  const name = String(raw.name || raw.shortName || '').trim() || 'TBD'
  const code = codeFromName(name, raw.tla)
  return {
    id: String(raw.id),
    code,
    slug: slugify(name),
    name: { en: name, ar: arabicTeamNames[code] || name },
    flagUrl: raw.crest || '',
    group,
    country: name,
  }
}

export function mapFootballDataFixture(raw: any): Match {
  assertObject(raw, 'fixture')
  if (!raw.id || !raw.utcDate) throw new FootballDataError('MAPPING_FAILURE', 'football-data.org fixture is missing id or utcDate.', 502, raw)
  const group = normalizeGroupName(raw.group)
  const refereeName = raw.referees?.length ? raw.referees[0]?.name || null : null
  return {
    id: String(raw.id),
    stage: stageFromName(raw.stage),
    group,
    status: statusMap[String(raw.status || '').toUpperCase()] || 'SCHEDULED',
    utcDate: new Date(raw.utcDate).toISOString(),
    minute: raw.minute ?? undefined,
    homeTeam: mapFootballDataTeam(raw.homeTeam, group),
    awayTeam: mapFootballDataTeam(raw.awayTeam, group),
    homeScore: raw.score?.fullTime?.home ?? raw.score?.regularTime?.home ?? undefined,
    awayScore: raw.score?.fullTime?.away ?? raw.score?.regularTime?.away ?? undefined,
    homePenaltyScore: raw.score?.penalties?.home ?? undefined,
    awayPenaltyScore: raw.score?.penalties?.away ?? undefined,
    homeHalfScore: raw.score?.halfTime?.home ?? undefined,
    awayHalfScore: raw.score?.halfTime?.away ?? undefined,
    homeExtraScore: raw.score?.extraTime?.home ?? undefined,
    awayExtraScore: raw.score?.extraTime?.away ?? undefined,
    matchday: raw.matchday ?? undefined,
    refereeName,
    lastUpdated: raw.lastUpdated ?? undefined,
    competitionName: raw.competition?.name ?? raw.competition ?? undefined,
    attendance: raw.attendance ?? undefined,
  }
}

export function mapFootballDataStanding(raw: any, group?: string): Standing[] {
  const standingGroup = normalizeGroupName(group || raw.group) || 'UNKNOWN'
  return (raw.table || []).map((row: any) => ({
    group: standingGroup,
    team: mapFootballDataTeam(row.team, standingGroup),
    position: Number(row.position || 0),
    played: Number(row.playedGames || 0),
    won: Number(row.won || 0),
    drawn: Number(row.draw || 0),
    lost: Number(row.lost || 0),
    goalsFor: Number(row.goalsFor || 0),
    goalsAgainst: Number(row.goalsAgainst || 0),
    goalsDifference: Number(row.goalDifference || 0),
    points: Number(row.points || 0),
    qualificationStatus: 'UNKNOWN',
  }))
}

export function buildGroupsFromStandings(standings: Standing[]): Group[] {
  const map = new Map<string, Team[]>()
  for (const standing of standings) {
    if (!standing.group || standing.group === 'UNKNOWN') continue
    map.set(standing.group, [...(map.get(standing.group) || []), standing.team])
  }
  return [...map.entries()].sort(([a], [b]) => a.localeCompare(b)).map(([id, teams]) => ({ id, name: { en: `Group ${id}`, ar: `المجموعة ${id}` }, teams }))
}

export function teamsFromFixturesAndStandings(fixtures: Match[], standings: Standing[]) {
  const map = new Map<string, Team>()
  for (const standing of standings) map.set(standing.team.id, { ...standing.team, group: standing.group })
  for (const fixture of fixtures) {
    map.set(fixture.homeTeam.id, { ...fixture.homeTeam, group: fixture.group || fixture.homeTeam.group })
    map.set(fixture.awayTeam.id, { ...fixture.awayTeam, group: fixture.group || fixture.awayTeam.group })
  }
  return [...map.values()]
}

export function enrichFixtureGroups(fixtures: Match[], standings: Standing[]) {
  const teamGroup = new Map(standings.map(row => [row.team.id, row.group]))
  return fixtures.map(match => {
    const homeGroup = teamGroup.get(match.homeTeam.id)
    const awayGroup = teamGroup.get(match.awayTeam.id)
    const group = match.group || (homeGroup && homeGroup === awayGroup ? homeGroup : undefined)
    return { ...match, group, homeTeam: { ...match.homeTeam, group: group || homeGroup }, awayTeam: { ...match.awayTeam, group: group || awayGroup } }
  })
}

export function normalizeBootstrap(args: { fixtures: Match[]; liveFixtures: Match[]; standings: Standing[]; egyptTeam: Team | null; egyptFixtures: Match[]; fetchedAt: string; competition: string }) {
  const today = cairoDate(new Date())
  const upcoming = args.fixtures.filter(match => match.status !== 'FINISHED').sort((a, b) => new Date(a.utcDate).getTime() - new Date(b.utcDate).getTime())
  const egyptGroup = args.egyptTeam?.group || args.egyptFixtures.find(match => match.group)?.group || null
  return {
    tournament: { competition: args.competition, name: 'FIFA World Cup' },
    liveMatches: args.liveFixtures,
    todayMatches: args.fixtures.filter(match => cairoDate(new Date(match.utcDate)) === today),
    upcomingMatches: upcoming,
    egypt: { team: args.egyptTeam, nextMatch: args.egyptFixtures.filter(match => match.status !== 'FINISHED').sort((a, b) => new Date(a.utcDate).getTime() - new Date(b.utcDate).getTime())[0] || null, matches: args.egyptFixtures, group: egyptGroup, standings: egyptGroup ? args.standings.filter(row => row.group === egyptGroup) : [] },
    groups: buildGroupsFromStandings(args.standings),
    teams: teamsFromFixturesAndStandings(args.fixtures, args.standings),
    standings: args.standings,
    fixtures: args.fixtures,
    fetchedAt: args.fetchedAt,
    source: 'football-data.org' as const,
  }
}

export function bootstrapToFootballDataSet(bootstrap: any): FootballDataSet {
  const fixtures = bootstrap.fixtures || uniqueMatches([...(bootstrap.liveMatches || []), ...(bootstrap.todayMatches || []), ...(bootstrap.upcomingMatches || []), ...(bootstrap.egypt?.matches || [])])
  return { teams: bootstrap.teams || [], matches: fixtures, groups: bootstrap.groups || [], standings: bootstrap.standings || [], stadiums: [], bracket: fixtures.filter((match: Match) => match.stage !== 'GROUP').map((match: Match, index: number) => ({ id: match.id, stage: match.stage as any, matchIndex: index + 1, utcDate: match.utcDate, homeTeam: match.homeTeam, awayTeam: match.awayTeam, homeScore: match.homeScore, awayScore: match.awayScore, status: match.status })), events: [] as MatchEvent[], stats: [] as MatchStat[], broadcasters: [] as Broadcaster[], meta: { provider: 'football-data.org', source: 'api', state: fixtures.length ? (bootstrap.liveMatches?.length ? 'live' : 'fresh') : 'no-data', lastUpdated: bootstrap.fetchedAt } }
}

export function resolveEgyptTeam(teams: Team[]) {
  return teams.find(team => team.code === 'EGY') || teams.find(team => /^egypt$/i.test(team.name.en) || /^egypt$/i.test(team.country || '')) || null
}

function stageFromName(stage?: string): Match['stage'] {
  const lower = String(stage || '').toLowerCase().replace(/_/g, ' ')
  if (lower.includes('last 32') || lower.includes('round of 32')) return 'ROUND_OF_32'
  if (lower.includes('last 16') || lower.includes('round of 16')) return 'ROUND_OF_16'
  if (lower.includes('quarter')) return 'QUARTER_FINAL'
  if (lower.includes('semi')) return 'SEMI_FINAL'
  if (lower.includes('third')) return 'THIRD_PLACE'
  if (lower.includes('final')) return 'FINAL'
  return 'GROUP'
}

function normalizeGroupName(value?: string | number) {
  const text = String(value || '').trim()
  const match = text.match(/(?:group\s*)?_?([A-L])(?:\b|$|_)/i)
  return match?.[1]?.toUpperCase()
}

function cairoDate(date: Date) {
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'Africa/Cairo', year: 'numeric', month: '2-digit', day: '2-digit' }).format(date)
}

function uniqueMatches(matches: Match[]) {
  return [...new Map(matches.map(match => [match.id, match])).values()].sort((a, b) => new Date(a.utcDate).getTime() - new Date(b.utcDate).getTime())
}
