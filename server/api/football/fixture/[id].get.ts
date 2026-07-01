import { fetchFixtureDetails } from '../_helpers'
import { publicFootballDataError } from '../../../utils/footballDataErrors'

export default defineEventHandler(async (event) => {
  try {
    const id = getRouterParam(event, 'id')
    if (!id) throw createError({ statusCode: 400, statusMessage: 'Fixture id is required.' })
    const result = await fetchFixtureDetails(id, { force: getQuery(event).force === 'true' })
    return { ...result.value, cached: result.cached, stale: result.stale }
  } catch (error) {
    const normalized = publicFootballDataError(error, import.meta.dev)
    throw createError({ statusCode: normalized.statusCode, statusMessage: normalized.body.message, data: normalized.body })
  }
})
