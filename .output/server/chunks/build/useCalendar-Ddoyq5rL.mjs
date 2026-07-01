import { a as useI18n } from './server.mjs';

const TOURNAMENT_KEY = "app.worldCup";
function useCalendar() {
  const { t } = useI18n();
  function getTournamentName() {
    return t(TOURNAMENT_KEY);
  }
  function generateIcs(event) {
    const start = new Date(event.startUtc).toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";
    const end = event.endUtc ? new Date(event.endUtc).toISOString().replace(/[-:]/g, "").split(".")[0] + "Z" : new Date(new Date(event.startUtc).getTime() + 2 * 60 * 60 * 1e3).toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";
    const now = (/* @__PURE__ */ new Date()).toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";
    const icsLines = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//World Cup Interactive Hub//EN",
      "CALSCALE:GREGORIAN",
      "METHOD:PUBLISH",
      "BEGIN:VEVENT",
      `DTSTAMP:${now}`,
      `UID:${event.startUtc}-${event.title.replace(/[^a-zA-Z0-9]/g, "")}@worldcup-hub`,
      `DTSTART:${start}`,
      `DTEND:${end}`,
      `SUMMARY:${event.title}`
    ];
    if (event.location) {
      icsLines.push(`LOCATION:${event.location}`);
    }
    if (event.description) {
      icsLines.push(`DESCRIPTION:${event.description.replace(/\n/g, "\\n")}`);
    }
    if (event.url) {
      icsLines.push(`URL:${event.url}`);
    }
    icsLines.push("END:VEVENT", "END:VCALENDAR");
    return icsLines.join("\r\n");
  }
  function downloadIcs(content, filename) {
    return;
  }
  function addSingleMatchToCalendar(match) {
    const tournamentName = getTournamentName();
    const title = `${match.homeTeam} vs ${match.awayTeam} - ${tournamentName}`;
    const location = match.stadium ? `${match.stadium}${match.city ? `, ${match.city}` : ""}` : void 0;
    const descParts = [`${tournamentName} - ${match.stage || "Group Stage"}`];
    if (match.watchUrl) descParts.push(`Watch: ${match.watchUrl}`);
    generateIcs({
      title,
      startUtc: match.kickoffAtUtc,
      location,
      description: descParts.join("\n"),
      url: match.watchUrl
    });
    `${match.homeTeam}-vs-${match.awayTeam}-world-cup.ics`.replace(/[^a-zA-Z0-9-_.]/g, "-");
  }
  function addAllTeamMatchesToCalendar(teamName, matches) {
    if (matches.length === 0) return;
    const tournamentName = getTournamentName();
    const events = matches.map((m) => {
      const title = `${m.homeTeam} vs ${m.awayTeam} - ${tournamentName}`;
      const location = m.stadium ? `${m.stadium}${m.city ? `, ${m.city}` : ""}` : void 0;
      return {
        title,
        startUtc: m.kickoffAtUtc,
        location,
        description: `${tournamentName} - ${m.stage || "Group Stage"}`
      };
    });
    downloadCombinedCalendar(events);
  }
  function downloadCombinedCalendar(events, filename) {
    const now = (/* @__PURE__ */ new Date()).toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";
    const lines = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//World Cup Interactive Hub//EN",
      "CALSCALE:GREGORIAN",
      "METHOD:PUBLISH"
    ];
    for (const event of events) {
      const start = new Date(event.startUtc).toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";
      const end = event.endUtc ? new Date(event.endUtc).toISOString().replace(/[-:]/g, "").split(".")[0] + "Z" : new Date(new Date(event.startUtc).getTime() + 2 * 60 * 60 * 1e3).toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";
      lines.push(
        "BEGIN:VEVENT",
        `DTSTAMP:${now}`,
        `UID:${event.startUtc}-${event.title.replace(/[^a-zA-Z0-9]/g, "")}@worldcup-hub`,
        `DTSTART:${start}`,
        `DTEND:${end}`,
        `SUMMARY:${event.title}`
      );
      if (event.location) lines.push(`LOCATION:${event.location}`);
      if (event.description) lines.push(`DESCRIPTION:${event.description.replace(/\n/g, "\\n")}`);
      lines.push("END:VEVENT");
    }
    lines.push("END:VCALENDAR");
  }
  return {
    generateIcs,
    downloadIcs,
    addSingleMatchToCalendar,
    addAllTeamMatchesToCalendar,
    downloadCombinedCalendar,
    getTournamentName
  };
}

export { useCalendar as u };
//# sourceMappingURL=useCalendar-Ddoyq5rL.mjs.map
