import { d as defineEventHandler, g as getQuery, c as createError } from '../../../nitro/nitro.mjs';
import { b as fetchWorldCupFixtures, g as fetchStandings, t as teamsFromFixturesAndStandings, p as publicFootballDataError } from './_helpers.mjs';
import 'node:http';
import 'node:https';
import 'node:events';
import 'node:buffer';
import 'node:fs';
import 'node:path';
import 'node:crypto';
import 'node:url';

const teams_get = defineEventHandler(async (event) => {
  try {
    const query = getQuery(event);
    const [fixtures, standings] = await Promise.all([
      fetchWorldCupFixtures({ force: query.force === "true" }),
      fetchStandings({ force: query.force === "true" })
    ]);
    return { teams: teamsFromFixturesAndStandings(fixtures.value, standings.value), fetchedAt: (/* @__PURE__ */ new Date()).toISOString(), cached: fixtures.cached && standings.cached, source: "football-data.org" };
  } catch (error) {
    const normalized = publicFootballDataError(error);
    throw createError({ statusCode: normalized.statusCode, statusMessage: normalized.body.message, data: normalized.body });
  }
});

export { teams_get as default };
//# sourceMappingURL=teams.get.mjs.map
