<template>
  <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
    <LoadingSkeleton v-if="loading" />
    <div v-else-if="!stadium">
      <EmptyState :title="t('stadiums.noData')" :description="t('stadiums.noData')" />
    </div>
    <template v-else>
      <NuxtLink to="/stadiums" class="inline-flex items-center gap-1 text-sm text-[#a2a1e0] hover:text-white transition-colors mb-6">
        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"/></svg>
        {{ t('stadiums.allStadiums') }}
      </NuxtLink>

      <div class="glass rounded-2xl overflow-hidden">
        <div class="h-48 bg-gradient-to-br from-worldcup-500/20 to-midnight-500/20 flex items-center justify-center">
<div class="text-6xl font-black text-white/10">{{ stadiumField('name').charAt(0) }}</div>
         </div>
         <div class="p-6">
           <h1 class="text-2xl font-black text-white mb-2">{{ stadiumField('name') }}</h1>
           <div class="flex flex-wrap gap-4 text-sm text-[#a2a1e0] mb-4">
             <span>{{ stadiumField('city') }}, {{ stadiumField('country') }}</span>
            <span>&middot;</span>
            <span>{{ t('stadiums.capacity') }}: {{ t('stadiums.capacityShort', { n: (stadium.capacity / 1000).toFixed(0) }) }}</span>
            <span v-if="stadium.openedYear">&middot; {{ t('stadiums.opened') }} {{ stadium.openedYear }}</span>
          </div>
          <p v-if="stadium.description" class="text-sm text-[#a2a1e0]">{{ stadiumField('description') }}</p>
        </div>
      </div>

      <div class="mt-8">
        <h2 class="text-lg font-bold text-white mb-4">{{ t('stadiums.matchesAt', { name: stadiumField('name') }) }}</h2>
        <div v-if="stadiumMatches.length === 0" class="text-sm text-[#a2a1e0] text-center py-8">{{ t('stadiums.noMatches') }}</div>
        <div v-else class="space-y-3">
          <MatchCard v-for="m in stadiumMatches" :key="m.id" :match="m" :home-team="getTeam(m.homeTeamCode)" :away-team="getTeam(m.awayTeamCode)" :stadium="stadium" />
        </div>
      </div>
    </template>
  </div>
</template>

<script setup lang="ts">
import { useWorldCupStore } from '~/stores/worldCup'
import type { Team, Stadium } from '~/services/types'
import * as wc from '~/services/worldCupService'
import { getStadiumField } from '~/services/worldCupService'

const { t, locale } = useI18n()
const store = useWorldCupStore()
const route = useRoute()

const loading = ref(true)
const stadium = ref<Stadium | null>(null)

const stadiumMatches = computed(() => {
  if (!stadium.value) return []
  return store.allMatches.filter(m => m.stadiumId === stadium.value?.id)
    .sort((a, b) => new Date(a.kickoffAtUtc).getTime() - new Date(b.kickoffAtUtc).getTime())
})

function getTeam(code: string): Team | undefined { return store.getTeamByCode(code) }
function stadiumField(field: 'name' | 'city' | 'country' | 'description'): string {
  return getStadiumField(stadium.value ?? undefined, field, locale.value)
}

onMounted(() => {
  const slug = route.params.slug as string
  const found = wc.getStadium(slug)
  if (found) stadium.value = found
  loading.value = false
})

useHead({
  title: computed(() => stadium.value ? `${stadiumField('name')} - ${t('app.title')}` : t('stadiums.title'))
})
</script>
