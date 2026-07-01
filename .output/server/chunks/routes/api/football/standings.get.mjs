import { d as defineEventHandler, g as getQuery, c as createError } from '../../../nitro/nitro.mjs';
import { g as fetchStandings, k as buildGroups, p as publicFootballDataError } from './_helpers.mjs';
import 'node:http';
import 'node:https';
import 'node:events';
import 'node:buffer';
import 'node:fs';
import 'node:path';
import 'node:crypto';
import 'node:url';

const standings_get = defineEventHandler(async (event) => {
  try {
    const query = getQuery(event);
    const standings = await fetchStandings({ force: query.force === "true" });
    return {
      standings: standings.value,
      groups: buildGroups(standings.value),
      fetchedAt: standings.savedAt,
      cached: standings.cached,
      source: "football-data.org"
    };
  } catch (error) {
    const normalized = publicFootballDataError(error);
    throw createError({ statusCode: normalized.statusCode, statusMessage: normalized.body.message, data: normalized.body });
  }
});

export { standings_get as default };
//# sourceMappingURL=standings.get.mjs.map
