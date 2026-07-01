import type { BracketMatch as LegacyBracketMatch, Group as LegacyGroup, Match as LegacyMatch, MatchEvent as LegacyMatchEvent, MatchStat as LegacyMatchStat, Stadium as LegacyStadium, Standing as LegacyStanding, StreamingLink, Team as LegacyTeam } from '~/services/types'
import type { BracketMatch, FootballStage, FootballStatus, Group, Match, MatchEvent, MatchStat, Stadium, Standing, Team } from './footballTypes'

export const footballStatusToLegacy: Record<FootballStatus, LegacyMatch['status']> = {
  SCHEDULED: 'upcoming',
  TIMED: 'upcoming',
  LIVE: 'live',
  HALFTIME: 'live',
  FINISHED: 'finished',
  POSTPONED: 'postponed',
  CANCELLED: 'cancelled',
  SUSPENDED: 'suspended',
}

export const stageToLegacy: Record<FootballStage, LegacyMatch['stage']> = {
  GROUP: 'group',
  ROUND_OF_32: 'round_of_32',
  ROUND_OF_16: 'round_of_16',
  QUARTER_FINAL: 'quarter_final',
  SEMI_FINAL: 'semi_final',
  THIRD_PLACE: 'third_place',
  FINAL: 'final',
}

export function legacyStageToFootball(stage: LegacyMatch['stage']): FootballStage {
  const found = Object.entries(stageToLegacy).find(([, value]) => value === stage)
  return (found?.[0] as FootballStage | undefined) || 'GROUP'
}

export function mapFootballToLegacyTeams(teams: Team[]): LegacyTeam[] {
  return teams.map(team => ({
    id: team.id,
    code: team.code,
    slug: team.slug,
    name: team.name,
    flagUrl: team.flagUrl,
    continent: team.country || '',
    group: team.group || '',
    isArabCountry: ['EGY', 'KSA', 'MAR', 'TUN', 'QAT'].includes(team.code),
  }))
}

export function mapFootballToLegacyMatches(matches: Match[]): LegacyMatch[] {
  return matches.map(match => ({
    id: match.id,
    homeTeamCode: match.homeTeam.code,
    awayTeamCode: match.awayTeam.code,
    group: match.group || '',
    stage: stageToLegacy[match.stage],
    stadiumId: match.stadium?.id || '',
    kickoffAtUtc: match.utcDate,
    status: footballStatusToLegacy[match.status],
    homeScore: match.homeScore ?? null,
    awayScore: match.awayScore ?? null,
    winnerTeamCode: null,
    officialMatchUrl: null,
    homeTeamPenalties: match.homePenaltyScore ?? null,
    awayTeamPenalties: match.awayPenaltyScore ?? null,
    homeHalfScore: match.homeHalfScore ?? null,
    awayHalfScore: match.awayHalfScore ?? null,
    homeExtraScore: match.homeExtraScore ?? null,
    awayExtraScore: match.awayExtraScore ?? null,
    matchday: match.matchday ?? null,
    refereeName: match.refereeName ?? null,
    attendance: match.attendance ?? null,
    lastUpdated: match.lastUpdated ?? null,
    competitionName: match.competitionName ?? null,
  }))
}

export function mapFootballToLegacyGroups(groups: Group[]): LegacyGroup[] {
  return groups.map(group => ({ id: group.id, name: group.name.en, teams: group.teams.map(team => team.code) }))
}

export function mapFootballToLegacyStandings(standings: Standing[]): LegacyStanding[] {
  return standings.map(standing => ({
    group: standing.group,
    teamCode: standing.team.code,
    played: standing.played,
    won: standing.won,
    drawn: standing.drawn,
    lost: standing.lost,
    goalsFor: standing.goalsFor,
    goalsAgainst: standing.goalsAgainst,
    goalsDifference: standing.goalsDifference,
    points: standing.points,
    position: standing.position,
    qualified: standing.qualificationStatus === 'QUALIFIED',
  }))
}

export function mapFootballToLegacyStadiums(stadiums: Stadium[]): LegacyStadium[] {
  return stadiums.map(stadium => ({
    id: stadium.id,
    name: stadium.name,
    slug: stadium.slug,
    city: stadium.city,
    country: stadium.country,
    capacity: stadium.capacity || 0,
    latitude: stadium.latitude || 0,
    longitude: stadium.longitude || 0,
    imageUrl: stadium.imageUrl || null,
  }))
}

export function mapFootballToLegacyBracket(matches: BracketMatch[]): LegacyBracketMatch[] {
  return matches.map(match => ({
    id: match.id,
    round: stageToLegacy[match.stage],
    matchIndex: match.matchIndex,
    homeTeamCode: match.homeTeam?.code || null,
    awayTeamCode: match.awayTeam?.code || null,
    homeLabel: match.homePlaceholder,
    awayLabel: match.awayPlaceholder,
    homeScore: match.homeScore ?? null,
    awayScore: match.awayScore ?? null,
    winnerTeamCode: match.winnerTeamId || null,
    stadiumId: null,
    kickoffAtUtc: match.utcDate || null,
    status: footballStatusToLegacy[match.status],
  }))
}

export function mapFootballEventsToLegacy(events: MatchEvent[]): LegacyMatchEvent[] {
  return events.map(event => ({
    id: event.id,
    matchId: event.matchId,
    minute: event.minute,
    type: event.type === 'var' || event.type === 'other' ? 'substitution' : event.type,
    teamCode: event.teamCode || '',
    playerName: event.playerName || '',
    additionalInfo: event.detail,
  }))
}

export function mapFootballStatsToLegacy(stats: MatchStat[]): LegacyMatchStat[] {
  const grouped = new Map<string, LegacyMatchStat>()
  for (const stat of stats) {
    const key = `${stat.matchId}:${stat.teamCode || stat.teamId || ''}`
    const current = grouped.get(key) || { id: key, matchId: stat.matchId, teamCode: stat.teamCode || '', possession: 0, shots: 0, shotsOnTarget: 0, corners: 0, fouls: 0, yellowCards: 0, redCards: 0, offsides: 0 }
    const label = stat.label.toLowerCase()
    const value = typeof stat.value === 'number' ? stat.value : Number(String(stat.value).replace('%', '')) || 0
    if (label.includes('possession')) current.possession = value
    if (label === 'total shots') current.shots = value
    if (label.includes('shots on')) current.shotsOnTarget = value
    if (label.includes('corner')) current.corners = value
    if (label.includes('foul')) current.fouls = value
    if (label.includes('yellow')) current.yellowCards = value
    if (label.includes('red')) current.redCards = value
    if (label.includes('offside')) current.offsides = value
    grouped.set(key, current)
  }
  return [...grouped.values()]
}

export function broadcastersToStreamingLinks(): StreamingLink[] {
  return []
}
