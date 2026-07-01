import { u as useStorage, b as useRuntimeConfig } from '../../../nitro/nitro.mjs';

const pending = /* @__PURE__ */ new Map();
function key(name) {
  return `football-data:${name}`;
}
const footballDataTtl = {
  competition: 86400,
  fixtures: 300,
  today: 60,
  live: 60,
  standings: 300,
  teams: 300,
  fixture: 300
};
async function getServerCache(name) {
  const entry = await useStorage("cache").getItem(key(name));
  if (!entry) return null;
  const stale = Date.now() - new Date(entry.savedAt).getTime() > entry.ttlMs;
  return { value: entry.value, savedAt: entry.savedAt, stale };
}
async function setServerCache(name, value, ttlSeconds) {
  const entry = { value, savedAt: (/* @__PURE__ */ new Date()).toISOString(), ttlMs: ttlSeconds * 1e3 };
  await useStorage("cache").setItem(key(name), entry);
  return entry;
}
async function cachedServerRequest(name, ttlSeconds, loader, options = {}) {
  const cached = await getServerCache(name);
  if (cached && !cached.stale && !options.force) return { value: cached.value, cached: true, stale: false, savedAt: cached.savedAt };
  const pendingKey = key(name);
  const existing = pending.get(pendingKey);
  if (existing) {
    const value = await existing;
    return { value, cached: false, stale: false, savedAt: (/* @__PURE__ */ new Date()).toISOString() };
  }
  const promise = loader().finally(() => pending.delete(pendingKey));
  pending.set(pendingKey, promise);
  try {
    const value = await promise;
    const entry = await setServerCache(name, value, ttlSeconds);
    await setServerCache("last-successful-request-at", entry.savedAt, 86400);
    return { value, cached: false, stale: false, savedAt: entry.savedAt };
  } catch (error) {
    if (cached && options.staleOnError) return { value: cached.value, cached: true, stale: true, savedAt: cached.savedAt };
    throw error;
  }
}
async function serverCacheDiagnostics() {
  const keys = await useStorage("cache").getKeys("football-data");
  const last = await getServerCache("last-successful-request-at");
  return { keys: keys.length, lastSuccessfulRequestAt: (last == null ? void 0 : last.value) || null };
}
async function getCachedEgyptTeamId() {
  const cached = await getServerCache("egypt-team-id");
  return (cached == null ? void 0 : cached.value) || null;
}
async function setCachedEgyptTeamId(teamId) {
  await setServerCache("egypt-team-id", teamId, footballDataTtl.teams);
}

var __defProp = Object.defineProperty;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);
class FootballDataError extends Error {
  constructor(code, message, statusCode = 500, details) {
    super(message);
    __publicField(this, "code");
    __publicField(this, "statusCode");
    __publicField(this, "details");
    this.name = "FootballDataError";
    this.code = code;
    this.statusCode = statusCode;
    this.details = redactToken(details);
  }
}
function normalizeFootballDataError(error) {
  var _a, _b;
  if (error instanceof FootballDataError) return error;
  const anyError = error;
  const status = ((_a = anyError == null ? void 0 : anyError.response) == null ? void 0 : _a.status) || (anyError == null ? void 0 : anyError.status) || (anyError == null ? void 0 : anyError.statusCode);
  const data = redactToken((anyError == null ? void 0 : anyError.data) || ((_b = anyError == null ? void 0 : anyError.response) == null ? void 0 : _b._data));
  const message = String((data == null ? void 0 : data.message) || (anyError == null ? void 0 : anyError.message) || "football-data.org request failed");
  if ((anyError == null ? void 0 : anyError.name) === "AbortError") return new FootballDataError("TIMEOUT", "football-data.org request timed out.", 504, data);
  if (status === 401 || status === 403) return new FootballDataError("INVALID_TOKEN", message, status, data);
  if (status === 429) return new FootballDataError("RATE_LIMITED", message, 429, data);
  if (!status && /fetch failed|network|ENOTFOUND|ECONNRESET/i.test(message)) return new FootballDataError("NETWORK_UNAVAILABLE", "Network unavailable while contacting football-data.org.", 503, data);
  return new FootballDataError("PROVIDER_ERROR", message, status || 500, data);
}
function publicFootballDataError(error, dev) {
  const normalized = normalizeFootballDataError(error);
  return {
    statusCode: normalized.statusCode,
    body: {
      error: normalized.code,
      message: safeMessage(normalized.code),
      details: void 0
    }
  };
}
function safeMessage(code) {
  const messages = {
    PROVIDER_NOT_CONFIGURED: "Football data provider is not configured.",
    INVALID_TOKEN: "Football data provider authentication failed.",
    RATE_LIMITED: "Football data provider rate limit reached. Please retry shortly.",
    TIMEOUT: "Football data provider timed out. Please retry.",
    NO_FIXTURES: "No verified World Cup fixtures are available yet.",
    NETWORK_UNAVAILABLE: "Football data provider is currently unreachable.",
    MAPPING_FAILURE: "Football data could not be processed.",
    PROVIDER_ERROR: "Football data provider returned an error."
  };
  return messages[code];
}
function redactToken(value) {
  if (typeof value === "string") return value.replace(/X-Auth-Token:\s*[^\s]+/gi, "X-Auth-Token: [redacted]").replace(/FOOTBALL_DATA_API_TOKEN=[^&\s]+/g, "FOOTBALL_DATA_API_TOKEN=[redacted]");
  if (Array.isArray(value)) return value.map(redactToken);
  if (!value || typeof value !== "object") return value;
  return Object.fromEntries(Object.entries(value).map(([key, item]) => [/token|auth/i.test(key) ? [key, "[redacted]"] : [key, redactToken(item)]]));
}

const requestDedup = /* @__PURE__ */ new Map();
let throttle = Promise.resolve();
let blockedUntilMs = 0;
const minRequestGapMs = 6100;
const rateState = {
  available: null,
  availablePerMinute: null,
  resetAt: null,
  retryAfterSeconds: null,
  throttledUntil: null,
  lastStatus: null,
  lastUpdatedAt: null
};
function runtime() {
  const config = useRuntimeConfig();
  const token = String(config.footballDataApiToken || "");
  const baseUrl = String(config.footballDataBaseUrl || "https://api.football-data.org/v4");
  const competition = String(config.footballDataCompetition || "WC");
  if (!token) throw new FootballDataError("PROVIDER_NOT_CONFIGURED", "FOOTBALL_DATA_API_TOKEN is missing.", 500);
  return { token, baseUrl, competition };
}
function runtimeIdsOnly() {
  const config = useRuntimeConfig();
  return {
    baseUrl: String(config.footballDataBaseUrl || "https://api.football-data.org/v4"),
    competition: String(config.footballDataCompetition || "WC")
  };
}
function configured() {
  return Boolean(useRuntimeConfig().footballDataApiToken);
}
function abortSignal(timeoutMs, signal) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  if (signal) {
    if (signal.aborted) controller.abort();
    else signal.addEventListener("abort", () => controller.abort(), { once: true });
  }
  return { signal: controller.signal, clear: () => clearTimeout(timer) };
}
function clean(query) {
  return Object.fromEntries(Object.entries(query).filter(([, value]) => value !== void 0 && value !== null && value !== ""));
}
function parseHeaderNumber(value) {
  if (value == null) return null;
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : null;
}
function headerValue(headers, ...names) {
  for (const name of names) {
    const value = headers.get(name);
    if (value != null) return value;
  }
  return null;
}
function updateRateState(headers, status) {
  const available = parseHeaderNumber(headerValue(headers, "x-requestsavailable", "x-requests-available", "x-requestsavailable-min", "x-requests-available-minute"));
  const availablePerMinute = parseHeaderNumber(headerValue(headers, "x-requests-available-minute", "x-requestsavailable-minute"));
  const resetHeader = headerValue(headers, "x-requestcounter-reset", "x-request-counter-reset", "x-requests-reset", "x-reset-at");
  const retryAfter = parseHeaderNumber(headerValue(headers, "retry-after"));
  const now = Date.now();
  if (available != null) rateState.available = available;
  if (availablePerMinute != null) rateState.availablePerMinute = availablePerMinute;
  rateState.lastStatus = status;
  rateState.lastUpdatedAt = (/* @__PURE__ */ new Date()).toISOString();
  let nextBlockMs = 0;
  if (retryAfter != null && status === 429) nextBlockMs = now + retryAfter * 1e3;
  if (resetHeader) {
    const resetAtMs = Number.isFinite(Number(resetHeader)) ? Number(resetHeader) * 1e3 : Date.parse(resetHeader);
    if (Number.isFinite(resetAtMs)) {
      rateState.resetAt = new Date(resetAtMs).toISOString();
      if (available != null && available <= 1) nextBlockMs = Math.max(nextBlockMs, resetAtMs);
      if (availablePerMinute != null && availablePerMinute <= 1) nextBlockMs = Math.max(nextBlockMs, resetAtMs);
    }
  }
  if (nextBlockMs > now) {
    blockedUntilMs = Math.max(blockedUntilMs, nextBlockMs);
    rateState.throttledUntil = new Date(blockedUntilMs).toISOString();
  }
}
async function waitForRateLimitSlot() {
  throttle = throttle.then(async () => {
    const wait = Math.max(0, Math.max(blockedUntilMs - Date.now(), minRequestGapMs));
    if (wait) await new Promise((resolve) => setTimeout(resolve, wait));
  });
  return throttle;
}
async function footballDataRequest(path, query = {}, options = {}) {
  const { token, baseUrl } = runtime();
  const safeQuery = clean(query);
  const dedupeKey = `${path}:${JSON.stringify(safeQuery)}`;
  const pending = requestDedup.get(dedupeKey);
  if (pending) return pending;
  const request = (async () => {
    var _a, _b;
    const timeout = abortSignal(options.timeoutMs || 15e3, options.signal);
    const startedAt = Date.now();
    try {
      await waitForRateLimitSlot();
      if (false) ;
      const response = await $fetch.raw(`${baseUrl.replace(/\/$/, "")}${path}`, {
        method: "GET",
        query: safeQuery,
        headers: { "X-Auth-Token": token },
        signal: timeout.signal
      });
      updateRateState(response.headers, response.status);
      if (response.status === 429) {
        const retryAfter = parseHeaderNumber(response.headers.get("retry-after"));
        throw new FootballDataError("RATE_LIMITED", "football-data.org rate limit reached.", 429, { retryAfter });
      }
      if (false) ;
      return response._data;
    } catch (error) {
      const anyError = error;
      const responseHeaders = (_a = anyError == null ? void 0 : anyError.response) == null ? void 0 : _a.headers;
      const responseStatus = (_b = anyError == null ? void 0 : anyError.response) == null ? void 0 : _b.status;
      if (responseHeaders && responseStatus) updateRateState(responseHeaders, responseStatus);
      const retryAfter = parseHeaderNumber(responseHeaders ? headerValue(responseHeaders, "retry-after") : null);
      if (responseStatus === 429 && retryAfter != null) {
        blockedUntilMs = Math.max(blockedUntilMs, Date.now() + retryAfter * 1e3);
        rateState.retryAfterSeconds = retryAfter;
        rateState.throttledUntil = new Date(blockedUntilMs).toISOString();
      }
      throw normalizeFootballDataError(error);
    } finally {
      timeout.clear();
    }
  })().finally(() => requestDedup.delete(dedupeKey));
  requestDedup.set(dedupeKey, request);
  return request;
}
async function verifyFootballDataCompetition(options = {}) {
  const { competition } = footballDataIds();
  return footballDataRequest(`/competitions/${competition}`, {}, options);
}
function footballDataIds() {
  const { competition } = runtimeIdsOnly();
  return { competition };
}
function footballDataConfigured() {
  return configured();
}
function footballDataRateLimitState() {
  return { ...rateState };
}

const arabicTeamNames = {
  EGY: "\u0645\u0635\u0631",
  ARG: "\u0627\u0644\u0623\u0631\u062C\u0646\u062A\u064A\u0646",
  AUS: "\u0623\u0633\u062A\u0631\u0627\u0644\u064A\u0627",
  BEL: "\u0628\u0644\u062C\u064A\u0643\u0627",
  BRA: "\u0627\u0644\u0628\u0631\u0627\u0632\u064A\u0644",
  CAN: "\u0643\u0646\u062F\u0627",
  COL: "\u0643\u0648\u0644\u0648\u0645\u0628\u064A\u0627",
  CRO: "\u0643\u0631\u0648\u0627\u062A\u064A\u0627",
  DEN: "\u0627\u0644\u062F\u0646\u0645\u0627\u0631\u0643",
  ENG: "\u0625\u0646\u062C\u0644\u062A\u0631\u0627",
  FRA: "\u0641\u0631\u0646\u0633\u0627",
  GER: "\u0623\u0644\u0645\u0627\u0646\u064A\u0627",
  IRN: "\u0625\u064A\u0631\u0627\u0646",
  JPN: "\u0627\u0644\u064A\u0627\u0628\u0627\u0646",
  KOR: "\u0643\u0648\u0631\u064A\u0627 \u0627\u0644\u062C\u0646\u0648\u0628\u064A\u0629",
  KSA: "\u0627\u0644\u0633\u0639\u0648\u062F\u064A\u0629",
  MAR: "\u0627\u0644\u0645\u063A\u0631\u0628",
  MEX: "\u0627\u0644\u0645\u0643\u0633\u064A\u0643",
  NED: "\u0647\u0648\u0644\u0646\u062F\u0627",
  POR: "\u0627\u0644\u0628\u0631\u062A\u063A\u0627\u0644",
  QAT: "\u0642\u0637\u0631",
  SEN: "\u0627\u0644\u0633\u0646\u063A\u0627\u0644",
  ESP: "\u0625\u0633\u0628\u0627\u0646\u064A\u0627",
  SUI: "\u0633\u0648\u064A\u0633\u0631\u0627",
  TUN: "\u062A\u0648\u0646\u0633",
  URU: "\u0623\u0648\u0631\u0648\u063A\u0648\u0627\u064A",
  USA: "\u0627\u0644\u0648\u0644\u0627\u064A\u0627\u062A \u0627\u0644\u0645\u062A\u062D\u062F\u0629"
};
const statusMap = {
  SCHEDULED: "SCHEDULED",
  TIMED: "TIMED",
  IN_PLAY: "LIVE",
  LIVE: "LIVE",
  PAUSED: "HALFTIME",
  FINISHED: "FINISHED",
  POSTPONED: "POSTPONED",
  SUSPENDED: "SUSPENDED",
  CANCELED: "CANCELLED",
  CANCELLED: "CANCELLED",
  AWARDED: "FINISHED"
};
function assertObject(value, label) {
  if (!value || typeof value !== "object") throw new FootballDataError("MAPPING_FAILURE", `Malformed football-data.org ${label}.`, 502);
}
function slugify(value) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}
function codeFromName(name, code) {
  if (code) return code.toUpperCase();
  if (/egypt/i.test(name)) return "EGY";
  return name.slice(0, 3).toUpperCase();
}
function mapFootballDataTeam(raw, group) {
  if (!raw || typeof raw !== "object" || !raw.id) {
    return { id: "TBD", code: "TBD", slug: "tbd", name: { en: "TBD", ar: "\u063A\u064A\u0631 \u0645\u062D\u062F\u062F" }, flagUrl: "", group, country: "" };
  }
  const name = String(raw.name || raw.shortName || "").trim() || "TBD";
  const code = codeFromName(name, raw.tla);
  return {
    id: String(raw.id),
    code,
    slug: slugify(name),
    name: { en: name, ar: arabicTeamNames[code] || name },
    flagUrl: raw.crest || "",
    group,
    country: name
  };
}
function mapFootballDataFixture(raw) {
  var _a, _b, _c, _d, _e, _f, _g, _h, _i, _j, _k, _l, _m, _n, _o, _p, _q, _r, _s, _t, _u, _v, _w, _x, _y, _z, _A, _B, _C, _D, _E, _F, _G, _H, _I, _J, _K, _L, _M;
  assertObject(raw, "fixture");
  if (!raw.id || !raw.utcDate) throw new FootballDataError("MAPPING_FAILURE", "football-data.org fixture is missing id or utcDate.", 502, raw);
  const group = normalizeGroupName(raw.group);
  const refereeName = ((_a = raw.referees) == null ? void 0 : _a.length) ? ((_b = raw.referees[0]) == null ? void 0 : _b.name) || null : null;
  return {
    id: String(raw.id),
    stage: stageFromName(raw.stage),
    group,
    status: statusMap[String(raw.status || "").toUpperCase()] || "SCHEDULED",
    utcDate: new Date(raw.utcDate).toISOString(),
    minute: (_c = raw.minute) != null ? _c : void 0,
    homeTeam: mapFootballDataTeam(raw.homeTeam, group),
    awayTeam: mapFootballDataTeam(raw.awayTeam, group),
    homeScore: (_i = (_h = (_e = (_d = raw.score) == null ? void 0 : _d.fullTime) == null ? void 0 : _e.home) != null ? _h : (_g = (_f = raw.score) == null ? void 0 : _f.regularTime) == null ? void 0 : _g.home) != null ? _i : void 0,
    awayScore: (_o = (_n = (_k = (_j = raw.score) == null ? void 0 : _j.fullTime) == null ? void 0 : _k.away) != null ? _n : (_m = (_l = raw.score) == null ? void 0 : _l.regularTime) == null ? void 0 : _m.away) != null ? _o : void 0,
    homePenaltyScore: (_r = (_q = (_p = raw.score) == null ? void 0 : _p.penalties) == null ? void 0 : _q.home) != null ? _r : void 0,
    awayPenaltyScore: (_u = (_t = (_s = raw.score) == null ? void 0 : _s.penalties) == null ? void 0 : _t.away) != null ? _u : void 0,
    homeHalfScore: (_x = (_w = (_v = raw.score) == null ? void 0 : _v.halfTime) == null ? void 0 : _w.home) != null ? _x : void 0,
    awayHalfScore: (_A = (_z = (_y = raw.score) == null ? void 0 : _y.halfTime) == null ? void 0 : _z.away) != null ? _A : void 0,
    homeExtraScore: (_D = (_C = (_B = raw.score) == null ? void 0 : _B.extraTime) == null ? void 0 : _C.home) != null ? _D : void 0,
    awayExtraScore: (_G = (_F = (_E = raw.score) == null ? void 0 : _E.extraTime) == null ? void 0 : _F.away) != null ? _G : void 0,
    matchday: (_H = raw.matchday) != null ? _H : void 0,
    refereeName,
    lastUpdated: (_I = raw.lastUpdated) != null ? _I : void 0,
    competitionName: (_L = (_K = (_J = raw.competition) == null ? void 0 : _J.name) != null ? _K : raw.competition) != null ? _L : void 0,
    attendance: (_M = raw.attendance) != null ? _M : void 0
  };
}
function mapFootballDataStanding(raw, group) {
  const standingGroup = normalizeGroupName(group || raw.group) || "UNKNOWN";
  return (raw.table || []).map((row) => ({
    group: standingGroup,
    team: mapFootballDataTeam(row.team, standingGroup),
    position: Number(row.position || 0),
    played: Number(row.playedGames || 0),
    won: Number(row.won || 0),
    drawn: Number(row.draw || 0),
    lost: Number(row.lost || 0),
    goalsFor: Number(row.goalsFor || 0),
    goalsAgainst: Number(row.goalsAgainst || 0),
    goalsDifference: Number(row.goalDifference || 0),
    points: Number(row.points || 0),
    qualificationStatus: "UNKNOWN"
  }));
}
function buildGroupsFromStandings(standings) {
  const map = /* @__PURE__ */ new Map();
  for (const standing of standings) {
    if (!standing.group || standing.group === "UNKNOWN") continue;
    map.set(standing.group, [...map.get(standing.group) || [], standing.team]);
  }
  return [...map.entries()].sort(([a], [b]) => a.localeCompare(b)).map(([id, teams]) => ({ id, name: { en: `Group ${id}`, ar: `\u0627\u0644\u0645\u062C\u0645\u0648\u0639\u0629 ${id}` }, teams }));
}
function teamsFromFixturesAndStandings(fixtures, standings) {
  const map = /* @__PURE__ */ new Map();
  for (const standing of standings) map.set(standing.team.id, { ...standing.team, group: standing.group });
  for (const fixture of fixtures) {
    map.set(fixture.homeTeam.id, { ...fixture.homeTeam, group: fixture.group || fixture.homeTeam.group });
    map.set(fixture.awayTeam.id, { ...fixture.awayTeam, group: fixture.group || fixture.awayTeam.group });
  }
  return [...map.values()];
}
function enrichFixtureGroups(fixtures, standings) {
  const teamGroup = new Map(standings.map((row) => [row.team.id, row.group]));
  return fixtures.map((match) => {
    const homeGroup = teamGroup.get(match.homeTeam.id);
    const awayGroup = teamGroup.get(match.awayTeam.id);
    const group = match.group || (homeGroup && homeGroup === awayGroup ? homeGroup : void 0);
    return { ...match, group, homeTeam: { ...match.homeTeam, group: group || homeGroup }, awayTeam: { ...match.awayTeam, group: group || awayGroup } };
  });
}
function normalizeBootstrap(args) {
  var _a, _b;
  const today = cairoDate(/* @__PURE__ */ new Date());
  const upcoming = args.fixtures.filter((match) => match.status !== "FINISHED").sort((a, b) => new Date(a.utcDate).getTime() - new Date(b.utcDate).getTime());
  const egyptGroup = ((_a = args.egyptTeam) == null ? void 0 : _a.group) || ((_b = args.egyptFixtures.find((match) => match.group)) == null ? void 0 : _b.group) || null;
  return {
    tournament: { competition: args.competition, name: "FIFA World Cup" },
    liveMatches: args.liveFixtures,
    todayMatches: args.fixtures.filter((match) => cairoDate(new Date(match.utcDate)) === today),
    upcomingMatches: upcoming,
    egypt: { team: args.egyptTeam, nextMatch: args.egyptFixtures.filter((match) => match.status !== "FINISHED").sort((a, b) => new Date(a.utcDate).getTime() - new Date(b.utcDate).getTime())[0] || null, matches: args.egyptFixtures, group: egyptGroup, standings: egyptGroup ? args.standings.filter((row) => row.group === egyptGroup) : [] },
    groups: buildGroupsFromStandings(args.standings),
    teams: teamsFromFixturesAndStandings(args.fixtures, args.standings),
    standings: args.standings,
    fixtures: args.fixtures,
    fetchedAt: args.fetchedAt,
    source: "football-data.org"
  };
}
function resolveEgyptTeam(teams) {
  return teams.find((team) => team.code === "EGY") || teams.find((team) => /^egypt$/i.test(team.name.en) || /^egypt$/i.test(team.country || "")) || null;
}
function stageFromName(stage) {
  const lower = String(stage || "").toLowerCase().replace(/_/g, " ");
  if (lower.includes("last 32") || lower.includes("round of 32")) return "ROUND_OF_32";
  if (lower.includes("last 16") || lower.includes("round of 16")) return "ROUND_OF_16";
  if (lower.includes("quarter")) return "QUARTER_FINAL";
  if (lower.includes("semi")) return "SEMI_FINAL";
  if (lower.includes("third")) return "THIRD_PLACE";
  if (lower.includes("final")) return "FINAL";
  return "GROUP";
}
function normalizeGroupName(value) {
  var _a;
  const text = String(value || "").trim();
  const match = text.match(/(?:group\s*)?_?([A-L])(?:\b|$|_)/i);
  return (_a = match == null ? void 0 : match[1]) == null ? void 0 : _a.toUpperCase();
}
function cairoDate(date) {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Africa/Cairo", year: "numeric", month: "2-digit", day: "2-digit" }).format(date);
}

function cairoToday() {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Africa/Cairo", year: "numeric", month: "2-digit", day: "2-digit" }).format(/* @__PURE__ */ new Date());
}
async function fetchCompetition(options = {}) {
  footballDataIds();
  return cachedServerRequest("competition", footballDataTtl.competition, async () => verifyFootballDataCompetition({ signal: options.signal }), { force: options.force, staleOnError: true });
}
async function fetchWorldCupFixtures(options = {}) {
  const { competition } = footballDataIds();
  const cacheKey = options.date ? `fixtures:date:${options.date}` : options.dateFrom || options.dateTo || options.teamId || options.group || options.stage || options.status || options.page ? `fixtures:filtered:${JSON.stringify(options)}` : "fixtures:all";
  const ttl = options.date === cairoToday() ? footballDataTtl.today : footballDataTtl.fixtures;
  return cachedServerRequest(cacheKey, ttl, async () => {
    const query = {};
    if (options.date) {
      query.dateFrom = options.date;
      query.dateTo = options.date;
    }
    if (options.dateFrom) query.dateFrom = options.dateFrom;
    if (options.dateTo) query.dateTo = options.dateTo;
    const raw = await footballDataRequest(`/competitions/${competition}/matches`, query, { signal: options.signal });
    let fixtures = (raw.matches || []).map(mapFootballDataFixture);
    if (options.teamId) fixtures = fixtures.filter((fixture) => fixture.homeTeam.id === options.teamId || fixture.awayTeam.id === options.teamId);
    if (options.group) fixtures = fixtures.filter((fixture) => fixture.group === String(options.group).toUpperCase());
    if (options.stage) fixtures = fixtures.filter((fixture) => fixture.stage === options.stage);
    if (options.status) fixtures = fixtures.filter((fixture) => fixture.status === options.status);
    return fixtures.sort((a, b) => new Date(a.utcDate).getTime() - new Date(b.utcDate).getTime());
  }, { force: options.force, staleOnError: true });
}
async function fetchLiveFixtures(options = {}) {
  const { competition } = footballDataIds();
  return cachedServerRequest("fixtures:live", footballDataTtl.live, async () => {
    const raw = await footballDataRequest(`/competitions/${competition}/matches`, {}, { signal: options.signal });
    return (raw.matches || []).map(mapFootballDataFixture).filter((fixture) => fixture.status === "LIVE" || fixture.status === "HALFTIME");
  }, { force: options.force, staleOnError: true });
}
async function fetchStandings(options = {}) {
  const { competition } = footballDataIds();
  return cachedServerRequest("standings", footballDataTtl.standings, async () => {
    const raw = await footballDataRequest(`/competitions/${competition}/standings`, {}, { signal: options.signal });
    return (raw.standings || []).flatMap((standing) => mapFootballDataStanding(standing, standing.group)).sort((a, b) => a.group.localeCompare(b.group) || a.position - b.position);
  }, { force: options.force, staleOnError: true });
}
async function resolveEgypt(teams, fixtures, standings) {
  const cachedId = await getCachedEgyptTeamId();
  const allTeams = (teams == null ? void 0 : teams.length) ? teams : teamsFromFixturesAndStandings(fixtures || [], standings || []);
  const cachedTeam = cachedId ? allTeams.find((team) => team.id === cachedId) : null;
  if (cachedTeam) return cachedTeam;
  const egypt = resolveEgyptTeam(allTeams);
  if (!egypt) throw new FootballDataError("MAPPING_FAILURE", "Egypt team could not be resolved from football-data.org team data.", 502);
  await setCachedEgyptTeamId(egypt.id);
  return egypt;
}
async function fetchFixtureDetails(id, options = {}) {
  return cachedServerRequest(`fixture:${id}`, footballDataTtl.fixture, async () => {
    const raw = await footballDataRequest(`/matches/${id}`, {}, { signal: options.signal });
    if (!(raw == null ? void 0 : raw.id)) throw new FootballDataError("NO_FIXTURES", `football-data.org returned no fixture for id ${id}.`, 404);
    const fixture = mapFootballDataFixture(raw);
    return {
      fixture,
      events: [],
      statistics: [],
      lineups: [],
      referee: null,
      broadcasters: [],
      fetchedAt: (/* @__PURE__ */ new Date()).toISOString(),
      source: "football-data.org"
    };
  }, { force: options.force, staleOnError: true });
}
async function fetchBootstrap(options = {}) {
  const { competition } = footballDataIds();
  const [fixturesResult, liveResult, standingsResult] = await Promise.all([
    fetchWorldCupFixtures(options),
    fetchLiveFixtures(options),
    fetchStandings(options)
  ]);
  const standings = standingsResult.value;
  const fixtures = enrichFixtureGroups(fixturesResult.value, standings);
  const liveFixtures = enrichFixtureGroups(liveResult.value, standings);
  const teams = teamsFromFixturesAndStandings(fixtures, standings);
  const egyptTeam = await resolveEgypt(teams, fixtures, standings).catch(() => null);
  const egyptFixtures = egyptTeam ? fixtures.filter((fixture) => fixture.homeTeam.id === egyptTeam.id || fixture.awayTeam.id === egyptTeam.id) : [];
  const fetchedAt = (/* @__PURE__ */ new Date()).toISOString();
  return normalizeBootstrap({ fixtures, liveFixtures, standings, egyptTeam, egyptFixtures, fetchedAt, competition });
}
function buildGroups(standings) {
  return buildGroupsFromStandings(standings);
}

const _helpers = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  buildGroups: buildGroups,
  cairoToday: cairoToday,
  fetchBootstrap: fetchBootstrap,
  fetchCompetition: fetchCompetition,
  fetchFixtureDetails: fetchFixtureDetails,
  fetchLiveFixtures: fetchLiveFixtures,
  fetchStandings: fetchStandings,
  fetchWorldCupFixtures: fetchWorldCupFixtures,
  resolveEgypt: resolveEgypt
}, Symbol.toStringTag, { value: 'Module' }));

export { FootballDataError as F, _helpers as _, fetchFixtureDetails as a, fetchWorldCupFixtures as b, footballDataIds as c, footballDataConfigured as d, fetchCompetition as e, fetchBootstrap as f, fetchStandings as g, fetchLiveFixtures as h, footballDataRateLimitState as i, cairoToday as j, buildGroups as k, publicFootballDataError as p, resolveEgypt as r, serverCacheDiagnostics as s, teamsFromFixturesAndStandings as t };
//# sourceMappingURL=_helpers.mjs.map
