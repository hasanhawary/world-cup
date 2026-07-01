import { cairoToday, fetchLiveFixtures, fetchWorldCupFixtures } from './_helpers'
import { publicFootballDataError } from '../../utils/footballDataErrors'

export default defineEventHandler(async (event) => {
  try {
    const query = getQuery(event)
    const live = await fetchLiveFixtures({ force: query.force === 'true' })
    const today = live.value.length ? null : await fetchWorldCupFixtures({ date: cairoToday() }).catch(() => null)
    return {
      fixtures: live.value,
      todayFixtureCount: today?.value.length || 0,
      fetchedAt: live.savedAt,
      cached: live.cached,
      source: 'football-data.org',
    }
  } catch (error) {
    const normalized = publicFootballDataError(error, import.meta.dev)
    throw createError({ statusCode: normalized.statusCode, statusMessage: normalized.body.message, data: normalized.body })
  }
})
