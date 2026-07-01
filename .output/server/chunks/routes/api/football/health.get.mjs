import { d as defineEventHandler } from '../../../nitro/nitro.mjs';
import { c as footballDataIds, s as serverCacheDiagnostics, d as footballDataConfigured, e as fetchCompetition, b as fetchWorldCupFixtures, g as fetchStandings, h as fetchLiveFixtures, t as teamsFromFixturesAndStandings, r as resolveEgypt, i as footballDataRateLimitState, p as publicFootballDataError } from './_helpers.mjs';
import 'node:http';
import 'node:https';
import 'node:events';
import 'node:buffer';
import 'node:fs';
import 'node:path';
import 'node:crypto';
import 'node:url';

const health_get = defineEventHandler(async () => {
  var _a, _b;
  const ids = footballDataIds();
  const cache = await serverCacheDiagnostics();
  if (!footballDataConfigured()) {
    return {
      configured: false,
      provider: "football-data.org",
      competition: ids.competition,
      authentication: "missing-token",
      fixturesAvailable: false,
      standingsAvailable: false,
      egyptResolved: false,
      fixtureCount: 0,
      lastSuccessfulRequestAt: cache.lastSuccessfulRequestAt
    };
  }
  try {
    const competition = await fetchCompetition();
    const [fixtures, standings] = await Promise.all([
      fetchWorldCupFixtures(),
      fetchStandings()
    ]);
    const [live, today] = await Promise.all([
      fetchLiveFixtures().catch(() => ({ value: [] })),
      fetchWorldCupFixtures({ date: new Intl.DateTimeFormat("en-CA", { timeZone: "Africa/Cairo", year: "numeric", month: "2-digit", day: "2-digit" }).format(/* @__PURE__ */ new Date()) }).catch(() => ({ value: [] }))
    ]);
    if (!((_a = competition.value) == null ? void 0 : _a.code) && !((_b = competition.value) == null ? void 0 : _b.id)) throw new Error("football-data.org returned an empty competition response.");
    if (!fixtures.value.length) throw new Error("football-data.org returned an empty matches response.");
    const teams = teamsFromFixturesAndStandings(fixtures.value, standings.value);
    const egypt = await resolveEgypt(teams, fixtures.value, standings.value).catch(() => null);
    const egyptFixtureCount = egypt ? fixtures.value.filter((fixture) => fixture.homeTeam.id === egypt.id || fixture.awayTeam.id === egypt.id).length : 0;
    const sample = fixtures.value[0] || null;
    const refreshedCache = await serverCacheDiagnostics();
    return {
      configured: true,
      provider: "football-data.org",
      competition: ids.competition,
      authentication: "ok",
      fixturesAvailable: fixtures.value.length > 0,
      standingsAvailable: standings.value.length > 0,
      egyptResolved: Boolean(egypt),
      fixtureCount: fixtures.value.length,
      todayFixtureCount: today.value.length,
      liveFixtureCount: live.value.length,
      standingsGroupCount: new Set(standings.value.map((row) => row.group).filter(Boolean)).size,
      egyptTeamId: (egypt == null ? void 0 : egypt.id) || null,
      egyptFixtureCount,
      sampleFixtureId: (sample == null ? void 0 : sample.id) || null,
      sampleFixtureStatus: (sample == null ? void 0 : sample.status) || null,
      rateLimit: footballDataRateLimitState(),
      lastSuccessfulRequestAt: refreshedCache.lastSuccessfulRequestAt
    };
  } catch (error) {
    const normalized = publicFootballDataError(error);
    return {
      configured: true,
      provider: "football-data.org",
      competition: ids.competition,
      authentication: normalized.body.error === "INVALID_TOKEN" ? "failed" : "unknown",
      fixturesAvailable: false,
      standingsAvailable: false,
      egyptResolved: false,
      fixtureCount: 0,
      error: normalized.body,
      lastSuccessfulRequestAt: cache.lastSuccessfulRequestAt
    };
  }
});

export { health_get as default };
//# sourceMappingURL=health.get.mjs.map
