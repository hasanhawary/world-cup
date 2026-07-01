<template>
  <Teleport to="body">
    <div class="fixed inset-0 z-[100] flex items-center justify-center p-4" @click.self="$emit('close')">
      <div class="absolute inset-0 bg-black/60 backdrop-blur-sm"></div>
      <div class="relative glass rounded-2xl p-6 sm:p-8 max-w-md w-full max-h-[90vh] overflow-y-auto animate-fade-in" :dir="dir" :lang="locale">
        <div class="text-center mb-6">
          <div v-if="isChange" class="text-xs text-[#a2a1e0] uppercase tracking-wider mb-2">{{ t('country.selectNew') }}</div>
          <h2 class="text-xl font-bold text-white">
            {{ isChange ? t('country.changeFavorite') : t('country.pickTeam') }}
          </h2>
          <p class="text-sm text-[#a2a1e0] mt-1">
            {{ isChange ? t('country.chooseNew') : t('country.chooseFavorite') }}
          </p>
        </div>

        <div class="relative mb-4">
          <svg class="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#a2a1e0]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
          </svg>
          <input v-model="search" type="text" :placeholder="t('country.searchTeams')"
            class="w-full bg-white/5 border border-white/10 rounded-xl py-2.5 pl-10 pr-4 text-sm text-white placeholder:text-[#a2a1e0] focus:outline-none focus:border-worldcup-500/50 transition-colors" />
        </div>

        <div class="grid grid-cols-2 sm:grid-cols-3 gap-2 max-h-80 overflow-y-auto pr-1">
          <button v-for="team in filteredTeams" :key="team.code"
            @click="selectTeam(team)"
            class="flex flex-col items-center gap-1.5 p-3 rounded-xl transition-all card-hover"
            :class="selected?.code === team.code
              ? 'bg-worldcup-500/20 border-2 border-worldcup-500/50'
              : 'bg-white/5 border-2 border-transparent hover:bg-white/10'">
            <img :src="team.flagUrl" :alt="teamName(team)" class="w-8 h-8 rounded-full object-cover flag-shadow" />
            <span class="text-xs font-medium truncate w-full text-center">{{ teamName(team) }}</span>
            <span v-if="team.isArabCountry" class="text-[10px] text-gold-500">{{ t('country.arabCountry') }}</span>
          </button>
        </div>

        <div class="flex gap-2 mt-4">
          <button v-if="isChange" @click="$emit('close')"
            class="flex-1 py-2.5 rounded-xl text-sm font-medium bg-white/5 hover:bg-white/10 transition-colors">
            {{ t('country.cancel') }}
          </button>
          <button @click="confirm"
            :disabled="!selected"
            class="flex-1 py-2.5 rounded-xl text-sm font-bold transition-all"
            :class="selected
              ? 'bg-gradient-to-r from-worldcup-500 to-worldcup-600 text-white hover:shadow-lg hover:shadow-worldcup-500/25'
              : 'bg-white/5 text-[#a2a1e0] cursor-not-allowed'">
            {{ isChange ? t('country.change') : t('country.select') }}
          </button>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<script setup lang="ts">
import { useWorldCupStore } from '~/stores/worldCup'
import type { Team } from '~/services/types'
import { getTeamName } from '~/services/worldCupService'

const props = defineProps<{ isChange?: boolean }>()
const emit = defineEmits<{ close: []; select: [{ code: string; name: string; flagUrl: string }] }>()

const { t, locale, dir } = useI18n()
const store = useWorldCupStore()
const search = ref('')
const selected = ref<Team | null>(null)

const teams = computed(() => store.allTeams)

const filteredTeams = computed(() => {
  if (!search.value) return teams.value
  const s = search.value.toLowerCase()
  return teams.value.filter(t => {
    const name = getTeamName(t, locale.value).toLowerCase()
    return name.includes(s) || t.code.toLowerCase().includes(s)
  })
})

function teamName(team: Team): string {
  return getTeamName(team, locale.value)
}

function selectTeam(team: Team) {
  selected.value = team
}

function confirm() {
  if (!selected.value) return
  emit('select', {
    code: selected.value.code,
    name: getTeamName(selected.value, 'en'),
    flagUrl: selected.value.flagUrl
  })
}
</script>

<style scoped>
.animate-fade-in {
  animation: fadeIn 0.2s ease-out;
}
@keyframes fadeIn {
  from { opacity: 0; transform: scale(0.95); }
  to { opacity: 1; transform: scale(1); }
}
</style>
