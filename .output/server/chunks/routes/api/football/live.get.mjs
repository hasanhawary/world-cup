import { d as defineEventHandler, g as getQuery, c as createError } from '../../../nitro/nitro.mjs';
import { h as fetchLiveFixtures, b as fetchWorldCupFixtures, j as cairoToday, p as publicFootballDataError } from './_helpers.mjs';
import 'node:http';
import 'node:https';
import 'node:events';
import 'node:buffer';
import 'node:fs';
import 'node:path';
import 'node:crypto';
import 'node:url';

const live_get = defineEventHandler(async (event) => {
  try {
    const query = getQuery(event);
    const live = await fetchLiveFixtures({ force: query.force === "true" });
    const today = live.value.length ? null : await fetchWorldCupFixtures({ date: cairoToday() }).catch(() => null);
    return {
      fixtures: live.value,
      todayFixtureCount: (today == null ? void 0 : today.value.length) || 0,
      fetchedAt: live.savedAt,
      cached: live.cached,
      source: "football-data.org"
    };
  } catch (error) {
    const normalized = publicFootballDataError(error);
    throw createError({ statusCode: normalized.statusCode, statusMessage: normalized.body.message, data: normalized.body });
  }
});

export { live_get as default };
//# sourceMappingURL=live.get.mjs.map
