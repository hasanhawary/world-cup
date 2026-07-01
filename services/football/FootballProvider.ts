import type { FootballDataSet, FootballQuery, Match, MatchEvent, MatchStat, Standing, Team, Stadium } from './footballTypes'

export interface FootballProvider {
  readonly id: string
  readonly requiresProxy: boolean
  getTournamentData(query?: FootballQuery): Promise<FootballDataSet>
  getMatches(query?: FootballQuery): Promise<Match[]>
  getLiveMatches(query?: FootballQuery): Promise<Match[]>
  getStandings(query?: FootballQuery): Promise<Standing[]>
  getTeams(query?: FootballQuery): Promise<Team[]>
  getStadiums(query?: FootballQuery): Promise<Stadium[]>
  getMatchEvents(matchId: string, query?: FootballQuery): Promise<MatchEvent[]>
  getMatchStats(matchId: string, query?: FootballQuery): Promise<MatchStat[]>
}
