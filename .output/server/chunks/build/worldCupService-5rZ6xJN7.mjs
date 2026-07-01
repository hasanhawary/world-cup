import { defineStore } from 'pinia';

var __defProp = Object.defineProperty;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);
function uniqueStadiums(matches) {
  return [...new Map(matches.map((match) => match.stadium).filter(Boolean).map((stadium) => [stadium.id, stadium])).values()];
}
function uniqueMatches(matches) {
  return [...new Map(matches.map((match) => [match.id, match])).values()].sort((a, b) => new Date(a.utcDate).getTime() - new Date(b.utcDate).getTime());
}
function bracketFromMatches(matches) {
  return matches.filter((match) => match.stage !== "GROUP").map((match, index) => ({
    id: match.id,
    stage: match.stage,
    matchIndex: index + 1,
    utcDate: match.utcDate,
    homeTeam: match.homeTeam,
    awayTeam: match.awayTeam,
    homeScore: match.homeScore,
    awayScore: match.awayScore,
    status: match.status
  }));
}
class NuxtFootballProvider {
  constructor() {
    __publicField(this, "id", "football-data.org");
    __publicField(this, "requiresProxy", false);
  }
  async getTournamentData(query = {}) {
    var _a;
    const bootstrap = await $fetch("/api/football/bootstrap", { signal: query.signal, query: { force: query.force ? "true" : void 0 } });
    const matches = uniqueMatches(bootstrap.fixtures || [...bootstrap.liveMatches || [], ...bootstrap.todayMatches || [], ...bootstrap.upcomingMatches || [], ...((_a = bootstrap.egypt) == null ? void 0 : _a.matches) || []]);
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
        source: "api",
        state: matches.length ? (bootstrap.liveMatches || []).length ? "live" : "fresh" : "no-data",
        lastUpdated: bootstrap.fetchedAt
      }
    };
  }
  async getMatches(query = {}) {
    const response = await $fetch("/api/football/fixtures", { signal: query.signal, query: { force: query.force ? "true" : void 0 } });
    return response.fixtures || [];
  }
  async getLiveMatches(query = {}) {
    const response = await $fetch("/api/football/live", { signal: query.signal, query: { force: query.force ? "true" : void 0 } });
    return response.fixtures || [];
  }
  async getStandings(query = {}) {
    const response = await $fetch("/api/football/standings", { signal: query.signal, query: { force: query.force ? "true" : void 0 } });
    return response.standings || [];
  }
  async getTeams(query = {}) {
    const response = await $fetch("/api/football/teams", { signal: query.signal, query: { force: query.force ? "true" : void 0 } });
    return response.teams || [];
  }
  async getStadiums(query = {}) {
    const matches = await this.getMatches(query);
    return uniqueStadiums(matches);
  }
  async getMatchEvents(matchId, query = {}) {
    const response = await $fetch(`/api/football/fixture/${matchId}`, { signal: query.signal, query: { force: query.force ? "true" : void 0 } });
    return response.events || [];
  }
  async getMatchStats(matchId, query = {}) {
    const response = await $fetch(`/api/football/fixture/${matchId}`, { signal: query.signal, query: { force: query.force ? "true" : void 0 } });
    return response.statistics || [];
  }
}
function createFootballProvider() {
  return new NuxtFootballProvider();
}
const memoryCache = /* @__PURE__ */ new Map();
function readFootballCache(key, ttlMs) {
  const memory = memoryCache.get(key);
  let record = memory;
  if (!record) return null;
  Date.now() - new Date(record.savedAt).getTime();
  return { value: record.value, savedAt: record.savedAt, stale: false };
}
function writeFootballCache(key, value) {
  const record = { savedAt: (/* @__PURE__ */ new Date()).toISOString(), value };
  memoryCache.set(key, record);
  return record;
}
const footballStatusToLegacy = {
  SCHEDULED: "upcoming",
  TIMED: "upcoming",
  LIVE: "live",
  HALFTIME: "live",
  FINISHED: "finished",
  POSTPONED: "postponed",
  CANCELLED: "cancelled",
  SUSPENDED: "suspended"
};
const stageToLegacy = {
  GROUP: "group",
  ROUND_OF_32: "round_of_32",
  ROUND_OF_16: "round_of_16",
  QUARTER_FINAL: "quarter_final",
  SEMI_FINAL: "semi_final",
  THIRD_PLACE: "third_place",
  FINAL: "final"
};
function mapFootballToLegacyTeams(teams) {
  return teams.map((team) => ({
    id: team.id,
    code: team.code,
    slug: team.slug,
    name: team.name,
    flagUrl: team.flagUrl,
    continent: team.country || "",
    group: team.group || "",
    isArabCountry: ["EGY", "KSA", "MAR", "TUN", "QAT"].includes(team.code)
  }));
}
function mapFootballToLegacyMatches(matches) {
  return matches.map((match) => {
    var _a, _b, _c, _d, _e, _f, _g, _h, _i, _j, _k, _l, _m, _n;
    return {
      id: match.id,
      homeTeamCode: match.homeTeam.code,
      awayTeamCode: match.awayTeam.code,
      group: match.group || "",
      stage: stageToLegacy[match.stage],
      stadiumId: ((_a = match.stadium) == null ? void 0 : _a.id) || "",
      kickoffAtUtc: match.utcDate,
      status: footballStatusToLegacy[match.status],
      homeScore: (_b = match.homeScore) != null ? _b : null,
      awayScore: (_c = match.awayScore) != null ? _c : null,
      winnerTeamCode: null,
      officialMatchUrl: null,
      homeTeamPenalties: (_d = match.homePenaltyScore) != null ? _d : null,
      awayTeamPenalties: (_e = match.awayPenaltyScore) != null ? _e : null,
      homeHalfScore: (_f = match.homeHalfScore) != null ? _f : null,
      awayHalfScore: (_g = match.awayHalfScore) != null ? _g : null,
      homeExtraScore: (_h = match.homeExtraScore) != null ? _h : null,
      awayExtraScore: (_i = match.awayExtraScore) != null ? _i : null,
      matchday: (_j = match.matchday) != null ? _j : null,
      refereeName: (_k = match.refereeName) != null ? _k : null,
      attendance: (_l = match.attendance) != null ? _l : null,
      lastUpdated: (_m = match.lastUpdated) != null ? _m : null,
      competitionName: (_n = match.competitionName) != null ? _n : null
    };
  });
}
function mapFootballToLegacyGroups(groups) {
  return groups.map((group) => ({ id: group.id, name: group.name.en, teams: group.teams.map((team) => team.code) }));
}
function mapFootballToLegacyStandings(standings) {
  return standings.map((standing) => ({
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
    qualified: standing.qualificationStatus === "QUALIFIED"
  }));
}
function mapFootballToLegacyStadiums(stadiums) {
  return stadiums.map((stadium) => ({
    id: stadium.id,
    name: stadium.name,
    slug: stadium.slug,
    city: stadium.city,
    country: stadium.country,
    capacity: stadium.capacity || 0,
    latitude: stadium.latitude || 0,
    longitude: stadium.longitude || 0,
    imageUrl: stadium.imageUrl || null
  }));
}
function mapFootballToLegacyBracket(matches) {
  return matches.map((match) => {
    var _a, _b, _c, _d;
    return {
      id: match.id,
      round: stageToLegacy[match.stage],
      matchIndex: match.matchIndex,
      homeTeamCode: ((_a = match.homeTeam) == null ? void 0 : _a.code) || null,
      awayTeamCode: ((_b = match.awayTeam) == null ? void 0 : _b.code) || null,
      homeLabel: match.homePlaceholder,
      awayLabel: match.awayPlaceholder,
      homeScore: (_c = match.homeScore) != null ? _c : null,
      awayScore: (_d = match.awayScore) != null ? _d : null,
      winnerTeamCode: match.winnerTeamId || null,
      stadiumId: null,
      kickoffAtUtc: match.utcDate || null,
      status: footballStatusToLegacy[match.status]
    };
  });
}
function mapFootballEventsToLegacy(events) {
  return events.map((event) => ({
    id: event.id,
    matchId: event.matchId,
    minute: event.minute,
    type: event.type === "var" || event.type === "other" ? "substitution" : event.type,
    teamCode: event.teamCode || "",
    playerName: event.playerName || "",
    additionalInfo: event.detail
  }));
}
function mapFootballStatsToLegacy(stats) {
  const grouped = /* @__PURE__ */ new Map();
  for (const stat of stats) {
    const key = `${stat.matchId}:${stat.teamCode || stat.teamId || ""}`;
    const current = grouped.get(key) || { id: key, matchId: stat.matchId, teamCode: stat.teamCode || "", possession: 0, shots: 0, shotsOnTarget: 0, corners: 0, fouls: 0, yellowCards: 0, redCards: 0, offsides: 0 };
    const label = stat.label.toLowerCase();
    const value = typeof stat.value === "number" ? stat.value : Number(String(stat.value).replace("%", "")) || 0;
    if (label.includes("possession")) current.possession = value;
    if (label === "total shots") current.shots = value;
    if (label.includes("shots on")) current.shotsOnTarget = value;
    if (label.includes("corner")) current.corners = value;
    if (label.includes("foul")) current.fouls = value;
    if (label.includes("yellow")) current.yellowCards = value;
    if (label.includes("red")) current.redCards = value;
    if (label.includes("offside")) current.offsides = value;
    grouped.set(key, current);
  }
  return [...grouped.values()];
}
function broadcastersToStreamingLinks() {
  return [];
}
const useWorldCupStore = defineStore("worldCup", {
  state: () => ({
    teams: [],
    matches: [],
    groups: [],
    standings: [],
    stadiums: [],
    streamingLinks: [],
    bracket: [],
    matchEvents: [],
    matchStats: [],
    fixtureDetail: null,
    loading: false,
    error: null,
    dataSource: "api",
    dataState: "loading",
    lastUpdated: null,
    dataMessage: null,
    favoriteCountry: {
      code: null,
      name: null,
      flagUrl: null,
      selectedAt: null
    },
    filters: {
      country: null,
      group: null,
      stage: null,
      date: null,
      stadium: null,
      status: null,
      search: ""
    }
  }),
  getters: {
    allTeams: (state) => state.teams,
    allMatches: (state) => state.matches,
    allGroups: (state) => state.groups,
    allStandings: (state) => state.standings,
    allStadiums: (state) => state.stadiums,
    allBracket: (state) => state.bracket,
    getTeamByCode: (state) => (code) => state.teams.find((t) => t.code === code),
    getGroupById: (state) => (id) => state.groups.find((g) => g.id === id),
    getStadiumById: (state) => (id) => state.stadiums.find((s) => s.id === id),
    getMatchById: (state) => (id) => state.matches.find((m) => m.id === id),
    egyptMatches: (state) => state.matches.filter((m) => m.homeTeamCode === "EGY" || m.awayTeamCode === "EGY"),
    todayMatches: (state) => {
      const formatter = new Intl.DateTimeFormat("en-CA", { timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone, year: "numeric", month: "2-digit", day: "2-digit" });
      const today = formatter.format(/* @__PURE__ */ new Date());
      return state.matches.filter((m) => formatter.format(new Date(m.kickoffAtUtc)) === today);
    },
    liveMatches: (state) => state.matches.filter((m) => m.status === "live"),
    upcomingMatches: (state) => state.matches.filter((m) => m.status === "upcoming"),
    finishedMatches: (state) => state.matches.filter((m) => m.status === "finished"),
    arabCountries: (state) => state.teams.filter((t) => t.isArabCountry),
    favoriteTeam: (state) => {
      if (!state.favoriteCountry.code) return null;
      return state.teams.find((t) => t.code === state.favoriteCountry.code) || null;
    },
    favoriteTeamMatches: (state) => {
      if (!state.favoriteCountry.code) return [];
      const code = state.favoriteCountry.code;
      return state.matches.filter((m) => m.homeTeamCode === code || m.awayTeamCode === code);
    },
    nextFavoriteMatch: (state) => {
      if (!state.favoriteCountry.code) return null;
      const code = state.favoriteCountry.code;
      return state.matches.filter((m) => (m.homeTeamCode === code || m.awayTeamCode === code) && m.status !== "finished").sort((a, b) => new Date(a.kickoffAtUtc).getTime() - new Date(b.kickoffAtUtc).getTime())[0] || null;
    },
    nextEgyptMatch: (state) => {
      return state.matches.filter((m) => (m.homeTeamCode === "EGY" || m.awayTeamCode === "EGY") && m.status !== "finished").sort((a, b) => new Date(a.kickoffAtUtc).getTime() - new Date(b.kickoffAtUtc).getTime())[0] || null;
    },
    filteredMatches: (state) => {
      let result = [...state.matches];
      const f = state.filters;
      if (f.country) result = result.filter((m) => m.homeTeamCode === f.country || m.awayTeamCode === f.country);
      if (f.group) result = result.filter((m) => m.group === f.group);
      if (f.stage) result = result.filter((m) => m.stage === f.stage);
      if (f.date) result = result.filter((m) => m.kickoffAtUtc.startsWith(f.date));
      if (f.stadium) result = result.filter((m) => m.stadiumId === f.stadium);
      if (f.status) result = result.filter((m) => m.status === f.status);
      if (f.search) {
        const s = f.search.toLowerCase();
        result = result.filter((m) => {
          const home = state.teams.find((t) => t.code === m.homeTeamCode);
          const away = state.teams.find((t) => t.code === m.awayTeamCode);
          const homeName = (home == null ? void 0 : home.name) ? typeof home.name === "string" ? home.name : home.name.en || "" : "";
          const awayName = (away == null ? void 0 : away.name) ? typeof away.name === "string" ? away.name : away.name.en || "" : "";
          return homeName.toLowerCase().includes(s) || awayName.toLowerCase().includes(s);
        });
      }
      return result.sort((a, b) => new Date(a.kickoffAtUtc).getTime() - new Date(b.kickoffAtUtc).getTime());
    }
  },
  actions: {
    applyFootballData(data, metaOverride) {
      this.teams = mapFootballToLegacyTeams(data.teams);
      this.matches = mapFootballToLegacyMatches(data.matches);
      this.groups = mapFootballToLegacyGroups(data.groups);
      this.standings = mapFootballToLegacyStandings(data.standings);
      this.stadiums = mapFootballToLegacyStadiums(data.stadiums);
      this.streamingLinks = broadcastersToStreamingLinks();
      this.bracket = mapFootballToLegacyBracket(data.bracket);
      this.matchEvents = mapFootballEventsToLegacy(data.events);
      this.matchStats = mapFootballStatsToLegacy(data.stats);
      const meta = { ...data.meta, ...metaOverride };
      this.dataSource = meta.source === "api" ? "api" : "json";
      this.dataState = meta.state;
      this.lastUpdated = meta.lastUpdated || null;
      this.dataMessage = meta.message || null;
    },
    async loadAllData(force = false) {
      this.loading = true;
      this.error = null;
      this.dataState = "loading";
      try {
        const provider = createFootballProvider();
        const data = await provider.getTournamentData({ force });
        this.applyFootballData(data);
        writeFootballCache("dataset:latest-valid", data);
        this.loading = false;
      } catch (e) {
        const cached = readFootballCache("dataset:latest-valid");
        if (cached) {
          this.applyFootballData(cached.value, {
            source: "cache",
            state: "offline-cache",
            lastUpdated: cached.savedAt,
            message: e.message || "API unavailable. Showing cached data."
          });
          this.error = null;
        } else {
          this.teams = [];
          this.matches = [];
          this.groups = [];
          this.standings = [];
          this.streamingLinks = [];
          this.bracket = [];
          this.matchEvents = [];
          this.matchStats = [];
          this.error = e.message || "Failed to load data";
          this.dataState = "api-unavailable";
          this.dataMessage = this.error;
        }
        this.loading = false;
      }
    },
    async refreshLiveMatches() {
      var _a, _b;
      try {
        const provider = createFootballProvider();
        const liveMatches = await provider.getLiveMatches();
        const legacyLiveMatches = mapFootballToLegacyMatches(liveMatches);
        for (const liveMatch of legacyLiveMatches) {
          const index = this.matches.findIndex((m) => m.id === liveMatch.id);
          if (index >= 0) this.matches[index] = liveMatch;
          else this.matches.push(liveMatch);
        }
        this.dataState = liveMatches.length ? "live" : "fresh";
        this.lastUpdated = (/* @__PURE__ */ new Date()).toISOString();
      } catch (e) {
        this.dataState = "api-unavailable";
        this.dataMessage = ((_b = (_a = e == null ? void 0 : e.data) == null ? void 0 : _a.data) == null ? void 0 : _b.message) || e.message || "Live refresh failed";
      }
    },
    async loadFixtureDetails(id) {
      const response = await $fetch(`/api/football/fixture/${id}`);
      const match = response.fixture;
      if (match) {
        const legacyMatch = mapFootballToLegacyMatches([match])[0];
        const index = this.matches.findIndex((m) => m.id === legacyMatch.id);
        if (index >= 0) this.matches[index] = legacyMatch;
        else this.matches.push(legacyMatch);
        for (const team of mapFootballToLegacyTeams([match.homeTeam, match.awayTeam])) {
          const teamIndex = this.teams.findIndex((existing) => existing.code === team.code);
          if (teamIndex >= 0) this.teams[teamIndex] = team;
          else this.teams.push(team);
        }
        this.matchEvents = mapFootballEventsToLegacy(response.events || []);
        this.matchStats = mapFootballStatsToLegacy(response.statistics || []);
        this.fixtureDetail = {
          fixture: legacyMatch,
          events: this.matchEvents,
          stats: this.matchStats,
          fetchedAt: response.fetchedAt || (/* @__PURE__ */ new Date()).toISOString()
        };
        this.lastUpdated = response.fetchedAt || (/* @__PURE__ */ new Date()).toISOString();
      }
      return response;
    },
    setFavoriteCountry(code, name, flagUrl) {
      this.favoriteCountry = { code, name, flagUrl, selectedAt: (/* @__PURE__ */ new Date()).toISOString() };
      if (typeof localStorage !== "undefined") {
        localStorage.setItem("wc_favorite", JSON.stringify(this.favoriteCountry));
      }
    },
    clearFavoriteCountry() {
      this.favoriteCountry = { code: null, name: null, flagUrl: null, selectedAt: null };
      if (typeof localStorage !== "undefined") {
        localStorage.removeItem("wc_favorite");
      }
    },
    loadFavoriteFromStorage() {
      if (typeof localStorage !== "undefined") {
        const saved = localStorage.getItem("wc_favorite");
        if (saved) {
          try {
            this.favoriteCountry = JSON.parse(saved);
          } catch {
          }
        }
      }
    },
    setFilters(filters) {
      Object.assign(this.filters, filters);
    },
    resetFilters() {
      this.filters = { country: null, group: null, stage: null, date: null, stadium: null, status: null, search: "" };
    }
  }
});
let streamingLinks = [];
function getTeamName(team, locale = "en") {
  if (!team) return "";
  if (typeof team.name === "string") return team.name;
  return team.name[locale] || team.name.en || "";
}
function getStadiumField(stadium, field, locale = "en") {
  if (!stadium) return "";
  const value = stadium[field];
  if (!value) return "";
  if (typeof value === "string") return value;
  return value[locale] || value.en || "";
}
function getOfficialWatchLinks(matchId, countryCode) {
  let links = streamingLinks.filter((l) => l.matchId === matchId && l.isOfficial);
  return links;
}

export { getStadiumField as a, getOfficialWatchLinks as b, getTeamName as g, useWorldCupStore as u };
//# sourceMappingURL=worldCupService-5rZ6xJN7.mjs.map
