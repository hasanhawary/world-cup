import { fetchWorldCupFixtures } from './_helpers'
import { FootballDataError, publicFootballDataError } from '../../utils/footballDataErrors'

export default defineEventHandler(async (event) => {
  try {
    const query = getQuery(event)
    const result = await fetchWorldCupFixtures({
      date: asString(query.date),
      dateFrom: asString(query.dateFrom),
      dateTo: asString(query.dateTo),
      teamId: asString(query.teamId),
      group: asString(query.group),
      stage: asString(query.stage),
      status: asString(query.status),
      page: query.page ? Number(query.page) : undefined,
      force: query.force === 'true',
    })
    if (!result.value.length) throw new FootballDataError('NO_FIXTURES', 'Provider returned no World Cup fixtures.', 404)
    return { fixtures: result.value, fetchedAt: result.savedAt, cached: result.cached, source: 'football-data.org' }
  } catch (error) {
    const normalized = publicFootballDataError(error, import.meta.dev)
    throw createError({ statusCode: normalized.statusCode, statusMessage: normalized.body.message, data: normalized.body })
  }
})

function asString(value: unknown) {
  return typeof value === 'string' ? value : undefined
}
