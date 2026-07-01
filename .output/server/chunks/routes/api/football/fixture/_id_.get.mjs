import { d as defineEventHandler, a as getRouterParam, c as createError, g as getQuery } from '../../../../nitro/nitro.mjs';
import { a as fetchFixtureDetails, p as publicFootballDataError } from '../_helpers.mjs';
import 'node:http';
import 'node:https';
import 'node:events';
import 'node:buffer';
import 'node:fs';
import 'node:path';
import 'node:crypto';
import 'node:url';

const _id__get = defineEventHandler(async (event) => {
  try {
    const id = getRouterParam(event, "id");
    if (!id) throw createError({ statusCode: 400, statusMessage: "Fixture id is required." });
    const result = await fetchFixtureDetails(id, { force: getQuery(event).force === "true" });
    return { ...result.value, cached: result.cached, stale: result.stale };
  } catch (error) {
    const normalized = publicFootballDataError(error);
    throw createError({ statusCode: normalized.statusCode, statusMessage: normalized.body.message, data: normalized.body });
  }
});

export { _id__get as default };
//# sourceMappingURL=_id_.get.mjs.map
