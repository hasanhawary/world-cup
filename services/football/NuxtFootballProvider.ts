import type { FootballProvider } from './FootballProvider'
import type { BracketMatch, FootballDataSet, FootballQuery, Match, MatchEvent, MatchStat, Stadium, Standing, Team } from './footballTypes'

function uniqueStadiums(matches: Match[]) {
  return [...new Map(matches.map(match => match.stadium).filter(Boolean).map(stadium => [stadium!.id, stadium!])).values()]
}

function uniqueMatches(matches: Match[]) {
  return [...new Map(matches.map(match => [match.id, match])).values()].sort((a, b) => new Date(a.utcDate).getTime() - new Date(b.utcDate).getTime())
}

function bracketFromMatches(matches: Match[]): BracketMatch[] {
  return matches.filter(match => match.stage !== 'GROUP').map((match, index) => ({
    id: match.id,
    stage: match.stage as Exclude<typeof match.stage, 'GROUP'>,
    matchIndex: index + 1,
    utcDate: match.utcDate,
    homeTeam: match.homeTeam,
    awayTeam: match.awayTeam,
    homeScore: match.homeScore,
    awayScore: match.awayScore,
    status: match.status,
  }))
}

export class NuxtFootballProvider implements FootballProvider {
  readonly id = 'football-data.org'
  readonly requiresProxy = false

  async getTournamentData(query: FootballQuery = {}): Promise<FootballDataSet> {
    const bootstrap = await $fetch<any>('/api/football/bootstrap', { signal: query.signal, query: { force: query.force ? 'true' : undefined } })
    const matches = uniqueMatches(bootstrap.fixtures || [...(bootstrap.liveMatches || []), ...(bootstrap.todayMatches || []), ...(bootstrap.upcomingMatches || []), ...(bootstrap.egypt?.matches || [])])
    return {
      teams: bootstrap.teams || [],
      matches,
      groups: bootstrap.groups || [],
      standings: bootstrap.standings || [],
      stadiums: uniqueStadiums(matches),
      bracket: bracketFromMatches(matches),
      events: [],
      stats: [],
      broadcasters: [],
      meta: {
        provider: this.id,
        source: 'api',
        state: matches.length ? ((bootstrap.liveMatches || []).length ? 'live' : 'fresh') : 'no-data',
        lastUpdated: bootstrap.fetchedAt,
      },
    }
  }

  async getMatches(query: FootballQuery = {}): Promise<Match[]> {
    const response = await $fetch<any>('/api/football/fixtures', { signal: query.signal, query: { force: query.force ? 'true' : undefined } })
    return response.fixtures || []
  }

  async getLiveMatches(query: FootballQuery = {}): Promise<Match[]> {
    const response = await $fetch<any>('/api/football/live', { signal: query.signal, query: { force: query.force ? 'true' : undefined } })
    return response.fixtures || []
  }

  async getStandings(query: FootballQuery = {}): Promise<Standing[]> {
    const response = await $fetch<any>('/api/football/standings', { signal: query.signal, query: { force: query.force ? 'true' : undefined } })
    return response.standings || []
  }

  async getTeams(query: FootballQuery = {}): Promise<Team[]> {
    const response = await $fetch<any>('/api/football/teams', { signal: query.signal, query: { force: query.force ? 'true' : undefined } })
    return response.teams || []
  }

  async getStadiums(query: FootballQuery = {}): Promise<Stadium[]> {
    const matches = await this.getMatches(query)
    return uniqueStadiums(matches)
  }

  async getMatchEvents(matchId: string, query: FootballQuery = {}): Promise<MatchEvent[]> {
    const response = await $fetch<any>(`/api/football/fixture/${matchId}`, { signal: query.signal, query: { force: query.force ? 'true' : undefined } })
    return response.events || []
  }

  async getMatchStats(matchId: string, query: FootballQuery = {}): Promise<MatchStat[]> {
    const response = await $fetch<any>(`/api/football/fixture/${matchId}`, { signal: query.signal, query: { force: query.force ? 'true' : undefined } })
    return response.statistics || []
  }
}
