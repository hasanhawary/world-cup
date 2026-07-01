import { d as defineEventHandler, g as getQuery, c as createError } from '../../../nitro/nitro.mjs';
import { b as fetchWorldCupFixtures, F as FootballDataError, p as publicFootballDataError } from './_helpers.mjs';
import 'node:http';
import 'node:https';
import 'node:events';
import 'node:buffer';
import 'node:fs';
import 'node:path';
import 'node:crypto';
import 'node:url';

const fixtures_get = defineEventHandler(async (event) => {
  try {
    const query = getQuery(event);
    const result = await fetchWorldCupFixtures({
      date: asString(query.date),
      dateFrom: asString(query.dateFrom),
      dateTo: asString(query.dateTo),
      teamId: asString(query.teamId),
      group: asString(query.group),
      stage: asString(query.stage),
      status: asString(query.status),
      page: query.page ? Number(query.page) : void 0,
      force: query.force === "true"
    });
    if (!result.value.length) throw new FootballDataError("NO_FIXTURES", "Provider returned no World Cup fixtures.", 404);
    return { fixtures: result.value, fetchedAt: result.savedAt, cached: result.cached, source: "football-data.org" };
  } catch (error) {
    const normalized = publicFootballDataError(error);
    throw createError({ statusCode: normalized.statusCode, statusMessage: normalized.body.message, data: normalized.body });
  }
});
function asString(value) {
  return typeof value === "string" ? value : void 0;
}

export { fixtures_get as default };
//# sourceMappingURL=fixtures.get.mjs.map
