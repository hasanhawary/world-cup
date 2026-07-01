<template>
  <article class="match-row" :class="{ 'is-live': match.status === 'live', 'is-placeholder': !homeTeam && !awayTeam }">
    <button type="button" class="match-clickable" @click="openMatch" :aria-label="`${teamName(homeTeam) || t('match.tbd')} vs ${teamName(awayTeam) || t('match.tbd')}`">
      <div class="match-time">
        <strong>{{ scoreOrTime }}</strong>
        <span v-if="showTimezone">{{ timeZone }}</span>
      </div>
      <div class="match-teams">
        <span class="team home">
          <img v-if="homeTeam?.flagUrl" :src="homeTeam.flagUrl" :alt="teamName(homeTeam)" />
          <span class="team-name">{{ teamName(homeTeam) || t('match.tbd') }}</span>
        </span>
        <span class="separator">{{ separator }}</span>
        <span class="team away">
          <img v-if="awayTeam?.flagUrl" :src="awayTeam.flagUrl" :alt="teamName(awayTeam)" />
          <span class="team-name">{{ teamName(awayTeam) || t('match.tbd') }}</span>
        </span>
      </div>
      <div class="match-meta">
        <MatchStatusBadge :status="match.status" />
        <span class="stage-label">{{ stageLabel }}</span>
        <span v-if="stadium" class="venue-label">{{ stadiumField('name') }}</span>
      </div>
    </button>
    <span class="favorite-wrapper" @click.stop>
      <FavoriteButton :id="match.id" type="match" :label="t('favorites.match')" />
    </span>
  </article>
</template>

<script setup lang="ts">
import type { Match, Stadium, Team } from '~/services/types'
import { getStadiumField, getTeamName } from '~/services/worldCupService'
import MatchStatusBadge from './MatchStatusBadge.vue'
import FavoriteButton from '~/components/common/FavoriteButton.vue'

const props = defineProps<{ match: Match; homeTeam?: Team; awayTeam?: Team; stadium?: Stadium }>()
const router = useRouter()
const { t, locale } = useI18n()
const { formatUserTime, getUserTimezone } = useTimezone()

const isScored = computed(() => props.match.status === 'finished' || props.match.status === 'live')
const score = computed(() => `${props.match.homeScore ?? 0} - ${props.match.awayScore ?? 0}`)
const separator = computed(() => isScored.value ? score.value : t('match.vs'))
const scoreOrTime = computed(() => isScored.value ? score.value : formatUserTime(props.match.kickoffAtUtc, 'HH:mm'))
const showTimezone = computed(() => !isScored.value)
const timeZone = computed(() => isScored.value ? '' : getUserTimezone())
const stageLabel = computed(() => props.match.group ? `${t('groups.group')} ${props.match.group}` : t(`stage.${props.match.stage}`))

function teamName(team?: Team) { return getTeamName(team, locale.value) }
function stadiumField(field: 'name' | 'city' | 'country') { return getStadiumField(props.stadium, field, locale.value) }
function openMatch() { router.push(`/matches/${props.match.id}`) }
</script>

<style scoped>
.match-row {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  gap: .5rem;
  align-items: center;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  background: linear-gradient(135deg, rgba(255,255,255,.06), rgba(255,255,255,.025));
  transition: transform .2s ease, border-color .2s ease, background .2s ease;
  overflow: hidden;
}
.match-row:hover { border-color: rgba(78,167,255,.28); }
.match-row:focus-within { border-color: var(--color-accent); }
.is-live { box-shadow: inset 3px 0 0 var(--color-live); }
[dir="rtl"] .is-live { box-shadow: inset -3px 0 0 var(--color-live); }
.is-placeholder { opacity: .55; }
.match-clickable {
  display: grid;
  grid-template-columns: minmax(4.5rem, .45fr) minmax(0, 2fr) minmax(10rem, 1fr);
  gap: 1rem;
  align-items: center;
  padding: .75rem .9rem;
  text-align: inherit;
  color: inherit;
  min-height: 3.5rem;
}
.match-clickable:hover { background: rgba(255,255,255,.03); }
.match-time { display: flex; flex-direction: column; gap: .1rem; color: var(--color-text-secondary); font-size: .75rem; }
.match-time strong { color: var(--color-text-primary); font-size: 1rem; }
.match-teams { display: grid; grid-template-columns: minmax(0,1fr) auto minmax(0,1fr); gap: .75rem; align-items: center; }
.team { display: flex; align-items: center; gap: .65rem; min-width: 0; font-weight: 800; }
.team.away { justify-content: flex-end; }
.team img { width: 2rem; height: 2rem; border-radius: 50%; object-fit: cover; flex-shrink: 0; }
.team-name { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.separator { color: var(--color-warning); font-weight: 900; font-variant-numeric: tabular-nums; }
.match-meta { display: flex; flex-wrap: wrap; gap: .45rem; align-items: center; color: var(--color-text-secondary); font-size: .75rem; }
.favorite-wrapper { padding-right: .5rem; }
[dir="rtl"] .favorite-wrapper { padding-right: 0; padding-left: .5rem; }
@media (max-width: 760px) {
  .match-clickable { grid-template-columns: 1fr auto; gap: .5rem; padding: .65rem; }
  .match-time { flex-direction: row; align-items: baseline; gap: .35rem; }
  .match-teams { grid-column: 1 / -1; order: -1; }
  .match-meta { grid-column: 1 / 2; }
}
</style>
