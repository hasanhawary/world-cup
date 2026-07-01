# World Cup 2026 Frontend

Frontend-only Nuxt 3 application for World Cup 2026 fixtures, live match states, groups, bracket, Egypt experience, favorites, and host-city map.

## Data Provider

The app no longer trusts or renders the old fixture/team/group JSON mock data. Runtime data is loaded through the normalized provider abstraction in `services/football/`.

Primary provider:

- football-data.org v4 via secure Nuxt server API routes.
- The browser calls only `/api/football/*`; it never receives the football-data.org token and never calls football-data.org directly.

Required environment variables:

```bash
FOOTBALL_DATA_API_TOKEN=
FOOTBALL_DATA_BASE_URL=https://api.football-data.org/v4
FOOTBALL_DATA_COMPETITION=WC
NUXT_PUBLIC_DEFAULT_TIMEZONE=Africa/Cairo
NUXT_PUBLIC_DEFAULT_COUNTRY=Egypt
```

Do not prefix `FOOTBALL_DATA_API_TOKEN` with `VITE_` or `NUXT_PUBLIC_`. Do not commit real API keys.

## Data Rules

- football-data.org responses are normalized in `server/utils/footballDataMapper.ts` before reaching the Pinia store.
- Components never render raw provider responses.
- Fixture dates are stored and processed as UTC ISO strings.
- User-facing times are displayed in the user timezone via `Intl`/Day.js.
- Egypt time is displayed explicitly as `Africa/Cairo`.
- No match results, fixtures, groups, standings, qualification status, broadcasters, or bracket assignments are hardcoded in Vue components.

## Caching

Primary cache is server-side in `server/utils/footballDataCache.ts` using Nitro storage. A short local fallback cache is kept only for resilience.

- Live fixtures: 60 seconds.
- Today's fixtures: 60 seconds.
- All fixtures: 5 minutes.
- Standings: 5 minutes by default.
- Teams: derived from cached fixtures and standings.
- Fixture details: 5 minutes.
- Latest valid dataset fallback is shown as `offline-cache` when API loading fails.
- Empty/API-unavailable/partial/cached states are visible through `DataFreshness`.

## Current Routes

- `/`: focused home with live now, Egypt next match, today's matches, group summary, favorites, and map CTA.
- `/matches`: local-time timeline with date controls and filters.
- `/matches/:id`: match center with score, status, venue, events/stat empty states, sharing, reminders.
- `/egypt-road`: Egypt next match, standings, qualification status, previous/upcoming matches, Cairo time.
- `/groups`: group selector, standings, best third-place comparison.
- `/bracket`: knockout bracket shell with zoom and no fake assignments.
- `/map`: Leaflet host-city/stadium map with date/team filters and stadium drawer.
- `/favorites`: locally stored team and match favorites.
- Existing `/stadiums`, `/stadiums/:slug`, and `/teams/:slug` routes remain present.

## Commands

```bash
npm install
npm run dev
npm run build
```

## Diagnostics

Development-only health endpoint:

```bash
curl http://localhost:3000/api/football/health
```

Useful endpoint checks:

```bash
curl "http://localhost:3000/api/football/bootstrap"
curl "http://localhost:3000/api/football/fixtures?page=1"
curl "http://localhost:3000/api/football/live"
curl "http://localhost:3000/api/football/standings"
curl "http://localhost:3000/api/football/teams"
curl "http://localhost:3000/api/football/fixture/FIXTURE_ID"
```

The health response never returns `FOOTBALL_DATA_API_TOKEN`.

## Verification Notes

Without `FOOTBALL_DATA_API_TOKEN`, `/api/football/health` returns `configured: false` and the app intentionally renders no fixtures. Configure the token to verify real fixtures, groups, standings, teams, scores, and status through football-data.org.
