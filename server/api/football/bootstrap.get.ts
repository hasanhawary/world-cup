import { fetchBootstrap } from './_helpers'
import { publicFootballDataError } from '../../utils/footballDataErrors'

export default defineEventHandler(async (event) => {
  try {
    const query = getQuery(event)
    return await fetchBootstrap({ force: query.force === 'true' })
  } catch (error) {
    const normalized = publicFootballDataError(error, import.meta.dev)
    throw createError({ statusCode: normalized.statusCode, statusMessage: normalized.body.message, data: normalized.body })
  }
})
