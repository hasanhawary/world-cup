export interface TeamName {
  en: string
  ar: string
}

export interface Team {
  id: string
  name: string | TeamName
  slug: string
  code: string
  flagUrl: string
  continent: string
  group: string
  isArabCountry: boolean
  fifaRanking?: number
  color?: string
}

export interface Match {
  id: string
  homeTeamCode: string
  awayTeamCode: string
  group: string
  stage: Stage
  stageLabel?: string
  stadiumId: string
  kickoffAtUtc: string
  status: MatchStatus
  homeScore: number | null
  awayScore: number | null
  winnerTeamCode: string | null
  officialMatchUrl: string | null
  homeTeamPenalties?: number | null
  awayTeamPenalties?: number | null
  homeHalfScore?: number | null
  awayHalfScore?: number | null
  homeExtraScore?: number | null
  awayExtraScore?: number | null
  matchday?: number | null
  refereeName?: string | null
  attendance?: number | null
  lastUpdated?: string | null
  competitionName?: string | null
}

export type MatchStatus = 'upcoming' | 'live' | 'finished' | 'postponed' | 'cancelled' | 'suspended'
export type Stage = 'group' | 'round_of_32' | 'round_of_16' | 'quarter_final' | 'semi_final' | 'third_place' | 'final'

export interface Group {
  id: string
  name: string
  teams: string[]
}

export interface Standing {
  group: string
  teamCode: string
  played: number
  won: number
  drawn: number
  lost: number
  goalsFor: number
  goalsAgainst: number
  goalsDifference: number
  points: number
  position: number
  qualified: boolean
}

export interface Stadium {
  id: string
  name: string | { en: string; ar: string }
  slug: string
  city: string | { en: string; ar: string }
  country: string | { en: string; ar: string }
  capacity: number
  latitude: number
  longitude: number
  imageUrl: string | null
  description?: string | { en: string; ar: string }
  openedYear?: number
}

export interface StreamingLink {
  id: string
  matchId: string
  countryCode: string
  platformName: string
  url: string
  isOfficial: boolean
  availableFrom: string | null
  availableTo: string | null
}

export interface BracketMatch {
  id: string
  round: Stage
  matchIndex: number
  homeTeamCode: string | null
  awayTeamCode: string | null
  homeLabel?: string
  awayLabel?: string
  homeScore: number | null
  awayScore: number | null
  winnerTeamCode: string | null
  stadiumId: string | null
  kickoffAtUtc: string | null
  status: MatchStatus
  parentMatchId?: string
}

export interface MatchEvent {
  id: string
  matchId: string
  minute: number
  type: 'goal' | 'yellow_card' | 'red_card' | 'substitution' | 'penalty' | 'own_goal'
  teamCode: string
  playerName: string
  additionalInfo?: string
}

export interface MatchStat {
  id: string
  matchId: string
  teamCode: string
  possession: number
  shots: number
  shotsOnTarget: number
  corners: number
  fouls: number
  yellowCards: number
  redCards: number
  offsides: number
}

export interface MatchDetails extends Match {
  homeTeam: Team
  awayTeam: Team
  stadium: Stadium
  events: MatchEvent[]
  stats: MatchStat[]
  streamingLinks: StreamingLink[]
}

export interface AppConfig {
  useExternalApi: boolean
  apiBaseUrl: string
  apiKey: string
  title: string
  defaultTimezone: string
  egyptTimezone: string
  defaultFavoriteCountry: string
}

export interface FilterState {
  country: string | null
  group: string | null
  stage: Stage | null
  date: string | null
  stadium: string | null
  status: MatchStatus | null
  search: string
}

export interface FavoriteCountryState {
  code: string | null
  name: string | null
  flagUrl: string | null
  selectedAt: string | null
}

export interface WorldCupState {
  teams: Team[]
  matches: Match[]
  groups: Group[]
  standings: Standing[]
  stadiums: Stadium[]
  streamingLinks: StreamingLink[]
  bracket: BracketMatch[]
  matchEvents: MatchEvent[]
  matchStats: MatchStat[]
  loading: boolean
  error: string | null
  dataSource: 'api' | 'json'
  dataState: 'loading' | 'live' | 'fresh' | 'offline-cache' | 'api-unavailable' | 'no-data' | 'partial-data'
  lastUpdated: string | null
  dataMessage: string | null
  favoriteCountry: FavoriteCountryState
  filters: FilterState
}
