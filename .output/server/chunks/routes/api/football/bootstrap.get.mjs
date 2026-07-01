import { d as defineEventHandler, g as getQuery, c as createError } from '../../../nitro/nitro.mjs';
import { f as fetchBootstrap, p as publicFootballDataError } from './_helpers.mjs';
import 'node:http';
import 'node:https';
import 'node:events';
import 'node:buffer';
import 'node:fs';
import 'node:path';
import 'node:crypto';
import 'node:url';

const bootstrap_get = defineEventHandler(async (event) => {
  try {
    const query = getQuery(event);
    return await fetchBootstrap({ force: query.force === "true" });
  } catch (error) {
    const normalized = publicFootballDataError(error);
    throw createError({ statusCode: normalized.statusCode, statusMessage: normalized.body.message, data: normalized.body });
  }
});

export { bootstrap_get as default };
//# sourceMappingURL=bootstrap.get.mjs.map
