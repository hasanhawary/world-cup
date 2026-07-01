import { buildGroups, fetchStandings } from './_helpers'
import { publicFootballDataError } from '../../utils/footballDataErrors'

export default defineEventHandler(async (event) => {
  try {
    const query = getQuery(event)
    const standings = await fetchStandings({ force: query.force === 'true' })
    return {
      standings: standings.value,
      groups: buildGroups(standings.value),
      fetchedAt: standings.savedAt,
      cached: standings.cached,
      source: 'football-data.org',
    }
  } catch (error) {
    const normalized = publicFootballDataError(error, import.meta.dev)
    throw createError({ statusCode: normalized.statusCode, statusMessage: normalized.body.message, data: normalized.body })
  }
})
