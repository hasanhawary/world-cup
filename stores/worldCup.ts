import { defineStore } from 'pinia'
import type { Team, Match, Group, Standing, Stadium, StreamingLink, BracketMatch, MatchEvent, MatchStat, FilterState, FavoriteCountryState } from '~/services/types'
import { createFootballProvider } from '~/services/football'
import { readFootballCache, writeFootballCache } from '~/services/football/footballCache'
import type { FootballDataSet, FootballDataMeta } from '~/services/football/footballTypes'
import {
  broadcastersToStreamingLinks,
  mapFootballEventsToLegacy,
  mapFootballStatsToLegacy,
  mapFootballToLegacyBracket,
  mapFootballToLegacyGroups,
  mapFootballToLegacyMatches,
  mapFootballToLegacyStadiums,
  mapFootballToLegacyStandings,
  mapFootballToLegacyTeams,
} from '~/services/football/footballMapper'

export const useWorldCupStore = defineStore('worldCup', {
  state: () => ({
    teams: [] as Team[],
    matches: [] as Match[],
    groups: [] as Group[],
    standings: [] as Standing[],
    stadiums: [] as Stadium[],
    streamingLinks: [] as StreamingLink[],
    bracket: [] as BracketMatch[],
    matchEvents: [] as MatchEvent[],
    matchStats: [] as MatchStat[],
    fixtureDetail: null as { fixture: Match; events: MatchEvent[]; stats: MatchStat[]; fetchedAt: string } | null,
    loading: false,
    error: null as string | null,
    dataSource: 'api' as 'api' | 'json',
    dataState: 'loading' as FootballDataMeta['state'],
    lastUpdated: null as string | null,
    dataMessage: null as string | null,
    favoriteCountry: {
      code: null as string | null,
      name: null as string | null,
      flagUrl: null as string | null,
      selectedAt: null as string | null
    } as FavoriteCountryState,
    filters: {
      country: null,
      group: null,
      stage: null,
      date: null,
      stadium: null,
      status: null,
      search: ''
    } as FilterState
  }),

  getters: {
    allTeams: (state) => state.teams,
    allMatches: (state) => state.matches,
    allGroups: (state) => state.groups,
    allStandings: (state) => state.standings,
    allStadiums: (state) => state.stadiums,
    allBracket: (state) => state.bracket,
    getTeamByCode: (state) => (code: string) => state.teams.find(t => t.code === code),
    getGroupById: (state) => (id: string) => state.groups.find(g => g.id === id),
    getStadiumById: (state) => (id: string) => state.stadiums.find(s => s.id === id),
    getMatchById: (state) => (id: string) => state.matches.find(m => m.id === id),
    egyptMatches: (state) => state.matches.filter(m => m.homeTeamCode === 'EGY' || m.awayTeamCode === 'EGY'),
    todayMatches: (state) => {
      const formatter = new Intl.DateTimeFormat('en-CA', { timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone, year: 'numeric', month: '2-digit', day: '2-digit' })
      const today = formatter.format(new Date())
      return state.matches.filter(m => formatter.format(new Date(m.kickoffAtUtc)) === today)
    },
    liveMatches: (state) => state.matches.filter(m => m.status === 'live'),
    upcomingMatches: (state) => state.matches.filter(m => m.status === 'upcoming'),
    finishedMatches: (state) => state.matches.filter(m => m.status === 'finished'),
    arabCountries: (state) => state.teams.filter(t => t.isArabCountry),
    favoriteTeam: (state) => {
      if (!state.favoriteCountry.code) return null
      return state.teams.find(t => t.code === state.favoriteCountry.code) || null
    },
    favoriteTeamMatches: (state) => {
      if (!state.favoriteCountry.code) return []
      const code = state.favoriteCountry.code
      return state.matches.filter(m => m.homeTeamCode === code || m.awayTeamCode === code)
    },
    nextFavoriteMatch: (state) => {
      if (!state.favoriteCountry.code) return null
      const code = state.favoriteCountry.code
      return state.matches
        .filter(m => (m.homeTeamCode === code || m.awayTeamCode === code) && m.status !== 'finished')
        .sort((a, b) => new Date(a.kickoffAtUtc).getTime() - new Date(b.kickoffAtUtc).getTime())[0] || null
    },
    nextEgyptMatch: (state) => {
      return state.matches
        .filter(m => (m.homeTeamCode === 'EGY' || m.awayTeamCode === 'EGY') && m.status !== 'finished')
        .sort((a, b) => new Date(a.kickoffAtUtc).getTime() - new Date(b.kickoffAtUtc).getTime())[0] || null
    },
    filteredMatches: (state) => {
      let result = [...state.matches]
      const f = state.filters
      if (f.country) result = result.filter(m => m.homeTeamCode === f.country || m.awayTeamCode === f.country)
      if (f.group) result = result.filter(m => m.group === f.group)
      if (f.stage) result = result.filter(m => m.stage === f.stage)
      if (f.date) result = result.filter(m => m.kickoffAtUtc.startsWith(f.date!))
      if (f.stadium) result = result.filter(m => m.stadiumId === f.stadium)
      if (f.status) result = result.filter(m => m.status === f.status)
      if (f.search) {
        const s = f.search.toLowerCase()
        result = result.filter(m => {
          const home = state.teams.find(t => t.code === m.homeTeamCode)
          const away = state.teams.find(t => t.code === m.awayTeamCode)
          const homeName = home?.name ? (typeof home.name === 'string' ? home.name : home.name.en || '') : ''
          const awayName = away?.name ? (typeof away.name === 'string' ? away.name : away.name.en || '') : ''
          return homeName.toLowerCase().includes(s) || awayName.toLowerCase().includes(s)
        })
      }
      return result.sort((a, b) => new Date(a.kickoffAtUtc).getTime() - new Date(b.kickoffAtUtc).getTime())
    }
  },

  actions: {
    applyFootballData(data: FootballDataSet, metaOverride?: Partial<FootballDataMeta>) {
      this.teams = mapFootballToLegacyTeams(data.teams)
      this.matches = mapFootballToLegacyMatches(data.matches)
      this.groups = mapFootballToLegacyGroups(data.groups)
      this.standings = mapFootballToLegacyStandings(data.standings)
      this.stadiums = mapFootballToLegacyStadiums(data.stadiums)
      this.streamingLinks = broadcastersToStreamingLinks()
      this.bracket = mapFootballToLegacyBracket(data.bracket)
      this.matchEvents = mapFootballEventsToLegacy(data.events)
      this.matchStats = mapFootballStatsToLegacy(data.stats)
      const meta = { ...data.meta, ...metaOverride }
      this.dataSource = meta.source === 'api' ? 'api' : 'json'
      this.dataState = meta.state
      this.lastUpdated = meta.lastUpdated || null
      this.dataMessage = meta.message || null
    },

    async loadAllData(force = false) {
      this.loading = true
      this.error = null
      this.dataState = 'loading'
      try {
        const provider = createFootballProvider()
        const data = await provider.getTournamentData({ force })
        this.applyFootballData(data)
        writeFootballCache('dataset:latest-valid', data)
        this.loading = false
      } catch (e: any) {
        const cached = readFootballCache<FootballDataSet>('dataset:latest-valid')
        if (cached) {
          this.applyFootballData(cached.value, {
            source: 'cache',
            state: 'offline-cache',
            lastUpdated: cached.savedAt,
            message: e.message || 'API unavailable. Showing cached data.',
          })
          this.error = null
        } else {
          this.teams = []
          this.matches = []
          this.groups = []
          this.standings = []
          this.streamingLinks = []
          this.bracket = []
          this.matchEvents = []
          this.matchStats = []
          this.error = e.message || 'Failed to load data'
          this.dataState = 'api-unavailable'
          this.dataMessage = this.error
        }
        this.loading = false
      }
    },

    async refreshLiveMatches() {
      try {
        const provider = createFootballProvider()
        const liveMatches = await provider.getLiveMatches()
        const legacyLiveMatches = mapFootballToLegacyMatches(liveMatches)
        for (const liveMatch of legacyLiveMatches) {
          const index = this.matches.findIndex(m => m.id === liveMatch.id)
          if (index >= 0) this.matches[index] = liveMatch
          else this.matches.push(liveMatch)
        }
        this.dataState = liveMatches.length ? 'live' : 'fresh'
        this.lastUpdated = new Date().toISOString()
      } catch (e: any) {
        this.dataState = 'api-unavailable'
        this.dataMessage = e?.data?.data?.message || e.message || 'Live refresh failed'
      }
    },

    async loadFixtureDetails(id: string) {
      const response = await $fetch<any>(`/api/football/fixture/${id}`)
      const match = response.fixture
      if (match) {
        const legacyMatch = mapFootballToLegacyMatches([match])[0]
        const index = this.matches.findIndex(m => m.id === legacyMatch.id)
        if (index >= 0) this.matches[index] = legacyMatch
        else this.matches.push(legacyMatch)
        for (const team of mapFootballToLegacyTeams([match.homeTeam, match.awayTeam])) {
          const teamIndex = this.teams.findIndex(existing => existing.code === team.code)
          if (teamIndex >= 0) this.teams[teamIndex] = team
          else this.teams.push(team)
        }
        this.matchEvents = mapFootballEventsToLegacy(response.events || [])
        this.matchStats = mapFootballStatsToLegacy(response.statistics || [])
        this.fixtureDetail = {
          fixture: legacyMatch,
          events: this.matchEvents,
          stats: this.matchStats,
          fetchedAt: response.fetchedAt || new Date().toISOString(),
        }
        this.lastUpdated = response.fetchedAt || new Date().toISOString()
      }
      return response
    },

    setFavoriteCountry(code: string, name: string, flagUrl: string) {
      this.favoriteCountry = { code, name, flagUrl, selectedAt: new Date().toISOString() }
      if (typeof localStorage !== 'undefined') {
        localStorage.setItem('wc_favorite', JSON.stringify(this.favoriteCountry))
      }
    },

    clearFavoriteCountry() {
      this.favoriteCountry = { code: null, name: null, flagUrl: null, selectedAt: null }
      if (typeof localStorage !== 'undefined') {
        localStorage.removeItem('wc_favorite')
      }
    },

    loadFavoriteFromStorage() {
      if (typeof localStorage !== 'undefined') {
        const saved = localStorage.getItem('wc_favorite')
        if (saved) {
          try {
            this.favoriteCountry = JSON.parse(saved)
          } catch { /* ignore */ }
        }
      }
    },

    setFilters(filters: Partial<FilterState>) {
      Object.assign(this.filters, filters)
    },

    resetFilters() {
      this.filters = { country: null, group: null, stage: null, date: null, stadium: null, status: null, search: '' }
    }
  }
})
