export type FootballStage = 'GROUP' | 'ROUND_OF_32' | 'ROUND_OF_16' | 'QUARTER_FINAL' | 'SEMI_FINAL' | 'THIRD_PLACE' | 'FINAL'
export type FootballStatus = 'SCHEDULED' | 'TIMED' | 'LIVE' | 'HALFTIME' | 'FINISHED' | 'POSTPONED' | 'CANCELLED' | 'SUSPENDED'

export interface LocalizedName {
  en: string
  ar: string
}

export interface Team {
  id: string
  code: string
  slug: string
  name: LocalizedName
  flagUrl: string
  group?: string
  country?: string
}

export interface Stadium {
  id: string
  name: LocalizedName
  slug: string
  city: LocalizedName
  country: LocalizedName
  capacity?: number
  latitude?: number
  longitude?: number
  imageUrl?: string | null
}

export interface Broadcaster {
  id: string
  name: string
  countryCode?: string
  url?: string
  verified: boolean
}

export interface MatchEvent {
  id: string
  matchId: string
  minute: number
  type: 'goal' | 'yellow_card' | 'red_card' | 'substitution' | 'penalty' | 'own_goal' | 'var' | 'other'
  teamId?: string
  teamCode?: string
  playerName?: string
  detail?: string
}

export interface MatchStat {
  id: string
  matchId: string
  teamId?: string
  teamCode?: string
  label: string
  value: number | string
}

export interface Match {
  id: string
  stage: FootballStage
  group?: string
  status: FootballStatus
  utcDate: string
  minute?: number
  homeTeam: Team
  awayTeam: Team
  homeScore?: number
  awayScore?: number
  homePenaltyScore?: number
  awayPenaltyScore?: number
  homeHalfScore?: number
  awayHalfScore?: number
  homeExtraScore?: number
  awayExtraScore?: number
  matchday?: number
  refereeName?: string | null
  lastUpdated?: string
  competitionName?: string
  attendance?: number
  stadium?: Stadium
  city?: string
  broadcaster?: Broadcaster
}

export interface FixtureDetail {
  fixture: Match
  events: MatchEvent[]
  statistics: MatchStat[]
  lineups: unknown[]
  referee: string | null
  broadcasters: Broadcaster[]
  fetchedAt: string
  source: string
}

export interface MatchCapabilities {
  hasEvents: boolean
  hasStatistics: boolean
  hasLineups: boolean
  hasVenue: boolean
  hasReferee: boolean
  hasBroadcasts: boolean
  hasGroupContext: boolean
  hasScoreBreakdown: boolean
  hasHalfTime: boolean
  hasMatchday: boolean
  hasCompetition: boolean
}

export interface Standing {
  group: string
  team: Team
  played: number
  won: number
  drawn: number
  lost: number
  goalsFor: number
  goalsAgainst: number
  goalsDifference: number
  points: number
  position: number
  qualificationStatus: 'QUALIFIED' | 'CAN_QUALIFY' | 'ELIMINATED' | 'WAITING' | 'NOT_AVAILABLE' | 'UNKNOWN'
}

export interface Group {
  id: string
  name: LocalizedName
  teams: Team[]
}

export interface BracketMatch {
  id: string
  stage: Exclude<FootballStage, 'GROUP'>
  matchIndex: number
  utcDate?: string
  homeTeam?: Team
  awayTeam?: Team
  homePlaceholder?: string
  awayPlaceholder?: string
  homeScore?: number
  awayScore?: number
  winnerTeamId?: string
  status: FootballStatus
}

export interface FootballDataMeta {
  provider: string
  lastUpdated?: string
  source: 'api' | 'cache' | 'mock' | 'empty'
  state: 'loading' | 'live' | 'fresh' | 'offline-cache' | 'api-unavailable' | 'no-data' | 'partial-data'
  message?: string
}

export interface FootballDataSet {
  teams: Team[]
  matches: Match[]
  groups: Group[]
  standings: Standing[]
  stadiums: Stadium[]
  bracket: BracketMatch[]
  events: MatchEvent[]
  stats: MatchStat[]
  broadcasters: Broadcaster[]
  meta: FootballDataMeta
}

export interface FootballQuery {
  signal?: AbortSignal
  force?: boolean
}
