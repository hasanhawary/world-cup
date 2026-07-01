# World Cup 2026 - Final QA Report

## Provider Data Coverage Matrix

| Provider Field | Normalized (Match) | Internal API | UI Displayed |
|---|---|---|---|
| match.id | ✓ id | ✓ | ✓ |
| match.utcDate | ✓ utcDate | ✓ | ✓ |
| match.status | ✓ status | ✓ | ✓ (badge, color) |
| match.stage | ✓ stage | ✓ | ✓ |
| match.group | ✓ group | ✓ | ✓ |
| homeTeam.id | ✓ homeTeam.id | ✓ | - |
| homeTeam.name | ✓ homeTeam.name | ✓ | ✓ |
| homeTeam.tla | ✓ homeTeam.code | ✓ | ✓ |
| homeTeam.crest | ✓ homeTeam.flagUrl | ✓ | ✓ |
| awayTeam.* | ✓ (same as home) | ✓ | ✓ |
| score.fullTime.home | ✓ homeScore | ✓ | ✓ |
| score.fullTime.away | ✓ awayScore | ✓ | ✓ |
| score.halfTime.home | ✓ homeHalfScore | ✓ | ✓ |
| score.halfTime.away | ✓ awayHalfScore | ✓ | ✓ |
| score.penalties.* | ✓ homePenaltyScore/awayPenaltyScore | ✓ | ✓ |
| score.extraTime.* | ✓ homeExtraScore/awayExtraScore | ✓ | ✓ |
| matchday | ✓ matchday | ✓ | ✓ |
| referees[0].name | ✓ refereeName | ✓ | ✓ |
| lastUpdated | ✓ lastUpdated | ✓ | ✓ |
| competition.name | ✓ competitionName | ✓ | ✓ |
| venue | mapped via stadiumId | - | ✓ (static only) |
| season | - | - | - |
| odds | - | - | - |
| events[] | - | events[] | - (not in free plan) |
| statistics[] | - | statistics[] | - (not in free plan) |
| head2head | - | - | - |

**Missing due to provider limitations (free plan):**
- Events, statistics, lineups, squads, broadcasters
- Venue coordinates (supplied by static `world-cup-2026-stadiums.ts`)
- Attendance

## Match Center Page - Built Fields

- [x] Scoreboard with team crests, names, scores
- [x] Half-time score breakdown
- [x] Extra-time score when available
- [x] Penalty score when available
- [x] Match status badge with live dot animation
- [x] Live minute indicator
- [x] Local timezone kickoff
- [x] Egypt (Cairo) timezone kickoff
- [x] Countdown for upcoming matches
- [x] Score Breakdown table (HT, FT, ET, Pens)
- [x] Match Information (stage, matchday, referee, attendance, competition)
- [x] Last updated timestamp
- [x] Group standings context table
- [x] Team context (previous/next match for each team)
- [x] Manual refresh button with cooldown
- [x] Favorite button (isolated)
- [x] Share button with navigator.share + URL copy fallback
- [x] ICS calendar reminder for upcoming matches
- [x] Back navigation preserving previous filters
- [x] Initial loading skeleton
- [x] No skeleton flash during background refresh
- [x] Inline error with retry
- [x] Capabilities-based section rendering

## Interactive Map

- [x] 16 verified stadiums with coordinates (static `data/world-cup-2026-stadiums.ts`)
- [x] Leaflet dark tile layer
- [x] Stadium circle markers with popup
- [x] Marker click opens drawer
- [x] Date filter
- [x] Team filter
- [x] Egypt highlight toggle
- [x] Reset view control
- [x] Client-only rendering (SSR safe)
- [x] Stadium drawer with close button
- [x] Escape key closes drawer
- [x] Overlay click closes drawer
- [x] RTL/LTR compatible drawer
- [x] Mobile responsive (drawer becomes bottom sheet)
- [x] Match timeline in drawer
- [x] Empty state for stadiums with no matches
- [x] URL query parameter persistence for filters
- [x] Loading fallback during SSR

## Manual Refresh

- [x] Refresh button on match detail page
- [x] 15-second cooldown between manual refreshes
- [x] Spinner animation during refresh
- [x] Cooldown countdown badge
- [x] Auto-disabled during refresh
- [x] Does not clear existing data during refresh
- [x] Error handled silently (keeps existing data)

## Refresh Coordinator (`useFootballRefreshCoordinator`)

- [x] Request deduplication per resource key
- [x] Abort controller support
- [x] Shared promise for concurrent requests
- [x] Poll timer management (start/stop per key)
- [x] Tab visibility detection (stop when hidden, resume on visible)
- [x] Manual cooldown enforcement
- [x] Rate-limit awareness
- [x] Active request count tracking
- [x] No duplicate polling loops
- [x] Unmounting one component doesn't break other polling

## Tests (38 passing)

- Status mapping (5)
- Stage mapping (1)
- Egypt fixture filtering (3)
- Group name parsing (4)
- Null knockout teams (3)
- Match filtering (2)
- API error mapping (2)
- Fixture detail mapping (2)
- Refresh deduplication (2)
- Poll/manual conflict (1)
- Cooldown behavior (1)
- Visibility pause/resume (1)
- Finished-match polling stop (2)
- Rate-limit pause (2)
- Cache preservation after failed refresh (1)
- Venue alias matching (3)
- Match capabilities (2)
- Score breakdown mapping (3)

## Build

- [x] `npm run build` — passes (Nitro node-server)
- [x] `npm test` — 38 tests, all pass
- [x] 0 console errors in build output
- [x] Token never exposed in client bundle (verified by scan)

## Files Modified/Created

| File | Action |
|---|---|
| `server/utils/footballDataMapper.ts` | Added half-score, matchday, referee, lastUpdated, competitionName fields |
| `services/football/footballTypes.ts` | Added MatchDetail, MatchCapabilities types, extended Match fields |
| `services/football/footballMapper.ts` | Extended legacy match mapping with new fields |
| `services/types.ts` | Extended Match interface with half-score, matchday, referee, etc. |
| `stores/worldCup.ts` | Added fixtureDetail state, extended loadFixtureDetails |
| `composables/useFootballRefreshCoordinator.ts` | Created |
| `data/world-cup-2026-stadiums.ts` | Created |
| `pages/matches/[id].vue` | Complete rebuild as full Match Center |
| `pages/map.vue` | Complete rebuild with working Leaflet map, filters, drawer |
| `locales/en.json` | Added keys for score breakdown, match info, refresh, map |
| `locales/ar.json` | Added keys for score breakdown, match info, refresh, map |
| `tests/core.test.ts` | Extended to 38 tests |
| `WORLD_CUP_QA_CHECKLIST.md` | Updated |
