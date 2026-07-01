const TOURNAMENT_KEY = 'app.worldCup'

export function useCalendar() {
  const { t } = useI18n()

  function getTournamentName(): string {
    return t(TOURNAMENT_KEY)
  }

  function generateIcs(event: {
    title: string
    startUtc: string
    endUtc?: string
    location?: string
    description?: string
    url?: string
  }): string {
    const start = new Date(event.startUtc).toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z'
    const end = event.endUtc
      ? new Date(event.endUtc).toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z'
      : new Date(new Date(event.startUtc).getTime() + 2 * 60 * 60 * 1000).toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z'

    const now = new Date().toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z'

    const icsLines = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//World Cup Interactive Hub//EN',
      'CALSCALE:GREGORIAN',
      'METHOD:PUBLISH',
      'BEGIN:VEVENT',
      `DTSTAMP:${now}`,
      `UID:${event.startUtc}-${event.title.replace(/[^a-zA-Z0-9]/g, '')}@worldcup-hub`,
      `DTSTART:${start}`,
      `DTEND:${end}`,
      `SUMMARY:${event.title}`,
    ]

    if (event.location) {
      icsLines.push(`LOCATION:${event.location}`)
    }
    if (event.description) {
      icsLines.push(`DESCRIPTION:${event.description.replace(/\n/g, '\\n')}`)
    }
    if (event.url) {
      icsLines.push(`URL:${event.url}`)
    }

    icsLines.push('END:VEVENT', 'END:VCALENDAR')
    return icsLines.join('\r\n')
  }

  function downloadIcs(content: string, filename: string) {
    if (typeof document === 'undefined') return
    const blob = new Blob([content], { type: 'text/calendar;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = filename
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  function addSingleMatchToCalendar(match: {
    homeTeam: string
    awayTeam: string
    kickoffAtUtc: string
    stadium?: string
    city?: string
    watchUrl?: string
    stage?: string
  }) {
    const tournamentName = getTournamentName()
    const title = `${match.homeTeam} vs ${match.awayTeam} - ${tournamentName}`
    const location = match.stadium ? `${match.stadium}${match.city ? `, ${match.city}` : ''}` : undefined
    const descParts = [`${tournamentName} - ${match.stage || 'Group Stage'}`]
    if (match.watchUrl) descParts.push(`Watch: ${match.watchUrl}`)
    const ics = generateIcs({
      title,
      startUtc: match.kickoffAtUtc,
      location,
      description: descParts.join('\n'),
      url: match.watchUrl
    })
    const filename = `${match.homeTeam}-vs-${match.awayTeam}-world-cup.ics`.replace(/[^a-zA-Z0-9-_.]/g, '-')
    downloadIcs(ics, filename)
  }

  function addAllTeamMatchesToCalendar(teamName: string, matches: Array<{
    homeTeam: string
    awayTeam: string
    kickoffAtUtc: string
    stadium?: string
    city?: string
    stage?: string
  }>) {
    if (matches.length === 0) return
    const tournamentName = getTournamentName()
    const events = matches.map(m => {
      const title = `${m.homeTeam} vs ${m.awayTeam} - ${tournamentName}`
      const location = m.stadium ? `${m.stadium}${m.city ? `, ${m.city}` : ''}` : undefined
      return {
        title,
        startUtc: m.kickoffAtUtc,
        location,
        description: `${tournamentName} - ${m.stage || 'Group Stage'}`,
      }
    })
    const filename = `${teamName}-world-cup-schedule.ics`.replace(/[^a-zA-Z0-9-_.]/g, '-')
    downloadCombinedCalendar(events, filename)
  }

  function downloadCombinedCalendar(events: Array<{ title: string; startUtc: string; endUtc?: string; location?: string; description?: string }>, filename: string) {
    const now = new Date().toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z'
    const lines = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//World Cup Interactive Hub//EN',
      'CALSCALE:GREGORIAN',
      'METHOD:PUBLISH'
    ]
    for (const event of events) {
      const start = new Date(event.startUtc).toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z'
      const end = event.endUtc
        ? new Date(event.endUtc).toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z'
        : new Date(new Date(event.startUtc).getTime() + 2 * 60 * 60 * 1000).toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z'
      lines.push(
        'BEGIN:VEVENT',
        `DTSTAMP:${now}`,
        `UID:${event.startUtc}-${event.title.replace(/[^a-zA-Z0-9]/g, '')}@worldcup-hub`,
        `DTSTART:${start}`,
        `DTEND:${end}`,
        `SUMMARY:${event.title}`
      )
      if (event.location) lines.push(`LOCATION:${event.location}`)
      if (event.description) lines.push(`DESCRIPTION:${event.description.replace(/\n/g, '\\n')}`)
      lines.push('END:VEVENT')
    }
    lines.push('END:VCALENDAR')
    downloadIcs(lines.join('\r\n'), filename)
  }

  return {
    generateIcs,
    downloadIcs,
    addSingleMatchToCalendar,
    addAllTeamMatchesToCalendar,
    downloadCombinedCalendar,
    getTournamentName
  }
}