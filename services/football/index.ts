import type { FootballProvider } from './FootballProvider'
import { NuxtFootballProvider } from './NuxtFootballProvider'

export function createFootballProvider(): FootballProvider {
  return new NuxtFootballProvider()
}
