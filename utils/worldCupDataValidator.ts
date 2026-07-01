import type { Team, Match, Group, Standing, Stadium, StreamingLink, BracketMatch } from '~/services/types'

export function validateDataIntegrity(
  teams: Team[],
  matches: Match[],
  groups: Group[],
  standings: Standing[],
  stadiums: Stadium[],
  streamingLinks: StreamingLink[],
  bracket: BracketMatch[]
): { valid: boolean; warnings: string[] } {
  if (import.meta.dev === false) return { valid: true, warnings: [] }

  const warnings: string[] = []

  // Team validation
  const teamCodes = new Set(teams.map(t => t.code))
  for (const team of teams) {
    if (!team.code) warnings.push(`Team missing code: ${JSON.stringify(team)}`)
    if (!team.slug) warnings.push(`Team ${team.code} missing slug`)
    if (!team.name) warnings.push(`Team ${team.code} missing name`)
    if (!team.flagUrl) warnings.push(`Team ${team.code} missing flagUrl`)
    if (!team.group) warnings.push(`Team ${team.code} missing group`)
  }

  // Duplicate team codes
  const seenCodes = new Set<string>()
  for (const team of teams) {
    if (seenCodes.has(team.code)) warnings.push(`Duplicate team code: ${team.code}`)
    seenCodes.add(team.code)
  }

  // Match validation
  const matchIds = new Set<string>()
  for (const match of matches) {
    if (!match.id) warnings.push(`Match missing id`)
    if (matchIds.has(match.id)) warnings.push(`Duplicate match id: ${match.id}`)
    matchIds.add(match.id)

    if (!match.homeTeamCode) warnings.push(`Match ${match.id} missing homeTeamCode`)
    else if (!teamCodes.has(match.homeTeamCode)) warnings.push(`Match ${match.id} references invalid home team: ${match.homeTeamCode}`)

    if (!match.awayTeamCode) warnings.push(`Match ${match.id} missing awayTeamCode`)
    else if (!teamCodes.has(match.awayTeamCode)) warnings.push(`Match ${match.id} references invalid away team: ${match.awayTeamCode}`)

    if (!match.stadiumId) warnings.push(`Match ${match.id} missing stadiumId`)
    else if (!stadiums.find(s => s.id === match.stadiumId)) warnings.push(`Match ${match.id} references invalid stadium: ${match.stadiumId}`)

    if (!match.kickoffAtUtc) warnings.push(`Match ${match.id} missing kickoffAtUtc`)
    else if (isNaN(Date.parse(match.kickoffAtUtc))) warnings.push(`Match ${match.id} has invalid kickoffAtUtc: ${match.kickoffAtUtc}`)

    if (!match.stage) warnings.push(`Match ${match.id} missing stage`)

    if (match.status === 'finished' && (match.homeScore === null || match.awayScore === null)) {
      warnings.push(`Match ${match.id} is finished but missing score`)
    }
  }

  // Group validation
  for (const group of groups) {
    if (!group.id) warnings.push(`Group missing id`)
    const missingTeams = (group.teams || []).filter(code => !teamCodes.has(code))
    if (missingTeams.length > 0) {
      warnings.push(`Group ${group.id} references invalid teams: ${missingTeams.join(', ')}`)
    }
  }

  // Standings validation
  for (const standing of standings) {
    if (!teamCodes.has(standing.teamCode)) {
      warnings.push(`Standing references invalid team: ${standing.teamCode}`)
    }
  }

  // Streaming links validation
  for (const link of streamingLinks) {
    if (!matchIds.has(link.matchId)) {
      warnings.push(`Streaming link ${link.id} references invalid match: ${link.matchId}`)
    }
    if (!link.platformName) warnings.push(`Streaming link ${link.id} missing platformName`)
    if (!link.url) warnings.push(`Streaming link ${link.id} missing url`)
  }

  // Bracket validation
  for (const bm of bracket) {
    if (bm.homeTeamCode && !teamCodes.has(bm.homeTeamCode)) {
      warnings.push(`Bracket match ${bm.id} references invalid home team: ${bm.homeTeamCode}`)
    }
    if (bm.awayTeamCode && !teamCodes.has(bm.awayTeamCode)) {
      warnings.push(`Bracket match ${bm.id} references invalid away team: ${bm.awayTeamCode}`)
    }
  }

  if (warnings.length > 0) {
    console.warn('World Cup Data Validation Warnings:')
    warnings.forEach(w => console.warn(`  ⚠ ${w}`))
  }

  return { valid: warnings.length === 0, warnings }
}
