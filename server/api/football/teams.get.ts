import { fetchStandings, fetchWorldCupFixtures } from './_helpers'
import { publicFootballDataError } from '../../utils/footballDataErrors'
import { teamsFromFixturesAndStandings } from '../../utils/footballDataMapper'

export default defineEventHandler(async (event) => {
  try {
    const query = getQuery(event)
    const [fixtures, standings] = await Promise.all([
      fetchWorldCupFixtures({ force: query.force === 'true' }),
      fetchStandings({ force: query.force === 'true' }),
    ])
    return { teams: teamsFromFixturesAndStandings(fixtures.value, standings.value), fetchedAt: new Date().toISOString(), cached: fixtures.cached && standings.cached, source: 'football-data.org' }
  } catch (error) {
    const normalized = publicFootballDataError(error, import.meta.dev)
    throw createError({ statusCode: normalized.statusCode, statusMessage: normalized.body.message, data: normalized.body })
  }
})
