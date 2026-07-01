import type { Team, Match, Group, Standing, Stadium, StreamingLink, BracketMatch, MatchEvent, MatchStat, MatchDetails, AppConfig } from './types'
import stadiumsData from '~/data/world-cup/stadiums.json'
import coordinatesData from '~/data/world-cup/team-coordinates.json'

let teams: Team[] = []
let matches: Match[] = []
let groups: Group[] = []
let standings: Standing[] = []
let stadiums: Stadium[] = stadiumsData as Stadium[]
let streamingLinks: StreamingLink[] = []
let bracket: BracketMatch[] = []
let matchEvents: MatchEvent[] = []
let matchStats: MatchStat[] = []

export function getTeams(): Team[] {
  return teams
}

export function getTeam(code: string): Team | undefined {
  return teams.find(t => t.code === code || t.slug === code)
}

export function getTeamBySlug(slug: string): Team | undefined {
  return teams.find(t => t.slug === slug)
}

export function getTeamName(team: Team | undefined, locale: string = 'en'): string {
  if (!team) return ''
  if (typeof team.name === 'string') return team.name
  return (team.name as any)[locale] || team.name.en || ''
}

export function getStadiumField(stadium: Stadium | undefined, field: 'name' | 'city' | 'country' | 'description', locale: string = 'en'): string {
  if (!stadium) return ''
  const value = (stadium as any)[field]
  if (!value) return ''
  if (typeof value === 'string') return value
  return value[locale] || value.en || ''
}

export function getGroups(): Group[] {
  return groups
}

export function getGroup(id: string): Group | undefined {
  return groups.find(g => g.id === id)
}

export function getMatches(filters?: { country?: string; group?: string; stage?: string; date?: string; stadium?: string; status?: string; search?: string }): Match[] {
  let result = [...matches]
  if (filters?.country) {
    result = result.filter(m => m.homeTeamCode === filters.country || m.awayTeamCode === filters.country)
  }
  if (filters?.group) {
    result = result.filter(m => m.group === filters.group)
  }
  if (filters?.stage) {
    result = result.filter(m => m.stage === filters.stage)
  }
  if (filters?.date) {
    result = result.filter(m => m.kickoffAtUtc.startsWith(filters.date!))
  }
  if (filters?.stadium) {
    result = result.filter(m => m.stadiumId === filters.stadium)
  }
  if (filters?.status) {
    result = result.filter(m => m.status === filters.status)
  }
  if (filters?.search) {
    const s = filters.search.toLowerCase()
    result = result.filter(m => {
      const home = getTeam(m.homeTeamCode)
      const away = getTeam(m.awayTeamCode)
      const homeName = home ? getTeamName(home) : ''
      const awayName = away ? getTeamName(away) : ''
      return homeName.toLowerCase().includes(s) || awayName.toLowerCase().includes(s)
    })
  }
  return result.sort((a, b) => new Date(a.kickoffAtUtc).getTime() - new Date(b.kickoffAtUtc).getTime())
}

export function getMatch(id: string): Match | undefined {
  return matches.find(m => m.id === id)
}

export function getMatchDetails(id: string): MatchDetails | undefined {
  const match = matches.find(m => m.id === id)
  if (!match) return undefined
  const homeTeam = getTeam(match.homeTeamCode)
  const awayTeam = getTeam(match.awayTeamCode)
  const stadium = getStadium(match.stadiumId)
  if (!homeTeam || !awayTeam || !stadium) return undefined
  const events = matchEvents.filter(e => e.matchId === id)
  const stats = matchStats.filter(s => s.matchId === id)
  const links = streamingLinks.filter(l => l.matchId === id)
  return { ...match, homeTeam, awayTeam, stadium, events, stats, streamingLinks: links }
}

export function getStandings(groupId?: string): Standing[] {
  let result = [...standings]
  if (groupId) {
    result = result.filter(s => s.group === groupId)
  }
  return result.sort((a, b) => {
    if (a.group !== b.group) return a.group.localeCompare(b.group)
    if (a.points !== b.points) return b.points - a.points
    if (a.goalsDifference !== b.goalsDifference) return b.goalsDifference - a.goalsDifference
    if (a.goalsFor !== b.goalsFor) return b.goalsFor - a.goalsFor
    const aTeam = teams.find(t => t.code === a.teamCode)
    const bTeam = teams.find(t => t.code === b.teamCode)
    const aName = aTeam ? getTeamName(aTeam) : a.teamCode
    const bName = bTeam ? getTeamName(bTeam) : b.teamCode
    return aName.localeCompare(bName)
  })
}

export function getStadiums(): Stadium[] {
  return stadiums
}

export function getStadium(slug: string): Stadium | undefined {
  return stadiums.find(s => s.id === slug || s.slug === slug)
}

export function getBracket(): BracketMatch[] {
  return bracket
}

export function getTodayMatches(): Match[] {
  const today = new Date().toISOString().split('T')[0]
  return getMatches({ date: today })
}

export function getLiveMatches(): Match[] {
  return matches.filter(m => m.status === 'live')
}

export function getTeamMatches(teamCode: string): Match[] {
  return getMatches({ country: teamCode })
}

export function getEgyptMatches(): Match[] {
  return getTeamMatches('EGY')
}

export function getOfficialWatchLinks(matchId: string, countryCode?: string): StreamingLink[] {
  let links = streamingLinks.filter(l => l.matchId === matchId && l.isOfficial)
  if (countryCode) {
    const countryLinks = links.filter(l => l.countryCode === countryCode)
    const globalLinks = links.filter(l => l.countryCode === 'ALL')
    return [...countryLinks, ...globalLinks]
  }
  return links
}

export function getStreamingLinksForMatch(matchId: string): StreamingLink[] {
  return streamingLinks.filter(l => l.matchId === matchId)
}

export function getAllStreamingLinks(): StreamingLink[] {
  return streamingLinks
}

export function getMatchEvents(matchId: string): MatchEvent[] {
  return matchEvents.filter(e => e.matchId === matchId)
}

export function getAllMatchEvents(): MatchEvent[] {
  return matchEvents
}

export function getMatchStats(matchId: string): MatchStat[] {
  return matchStats.filter(s => s.matchId === matchId)
}

export function getAllMatchStats(): MatchStat[] {
  return matchStats
}

export function recalculateStandings(): Standing[] {
  const newStandings: Standing[] = []
  for (const group of groups) {
    for (const teamCode of group.teams) {
      const teamMatches = matches.filter(
        m => m.group === group.id && m.status === 'finished' && (m.homeTeamCode === teamCode || m.awayTeamCode === teamCode)
      )
      let played = 0, won = 0, drawn = 0, lost = 0, gf = 0, ga = 0
      for (const m of teamMatches) {
        played++
        const isHome = m.homeTeamCode === teamCode
        const scored = isHome ? (m.homeScore ?? 0) : (m.awayScore ?? 0)
        const conceded = isHome ? (m.awayScore ?? 0) : (m.homeScore ?? 0)
        gf += scored
        ga += conceded
        if (scored > conceded) won++
        else if (scored === conceded) drawn++
        else lost++
      }
      newStandings.push({
        group: group.id,
        teamCode,
        played,
        won,
        drawn,
        lost,
        goalsFor: gf,
        goalsAgainst: ga,
        goalsDifference: gf - ga,
        points: won * 3 + drawn,
        position: 0,
        qualified: false
      })
    }
  }
  newStandings.sort((a, b) => {
    if (a.group !== b.group) return a.group.localeCompare(b.group)
    if (a.points !== b.points) return b.points - a.points
    if (a.goalsDifference !== b.goalsDifference) return b.goalsDifference - a.goalsDifference
    if (a.goalsFor !== b.goalsFor) return b.goalsFor - a.goalsFor
    const aTeam = teams.find(t => t.code === a.teamCode)
    const bTeam = teams.find(t => t.code === b.teamCode)
    const aName = aTeam ? getTeamName(aTeam) : a.teamCode
    const bName = bTeam ? getTeamName(bTeam) : b.teamCode
    return aName.localeCompare(bName)
  })
  const groupPositions: Record<string, number> = {}
  newStandings.forEach((s) => {
    const key = s.group
    groupPositions[key] = (groupPositions[key] || 0) + 1
    s.position = groupPositions[key]
  })
  return newStandings
}

export const config: AppConfig = {
  useExternalApi: false,
  apiBaseUrl: '',
  apiKey: '',
  title: 'World Cup Interactive Hub',
  defaultTimezone: 'UTC',
  egyptTimezone: 'Africa/Cairo',
  defaultFavoriteCountry: 'EGY'
}

export function getTeamCoordinates(): Record<string, [number, number]> {
  return coordinatesData as Record<string, [number, number]>
}
