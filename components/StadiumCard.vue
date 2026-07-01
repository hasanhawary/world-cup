<template>
  <div @click="$emit('click')" class="glass rounded-2xl overflow-hidden card-hover cursor-pointer group">
    <div class="h-32 bg-gradient-to-br from-worldcup-500/20 to-midnight-500/20 flex items-center justify-center relative overflow-hidden">
      <div v-if="stadium.imageUrl" class="absolute inset-0">
        <img v-if="stadium.imageUrl" :src="stadium.imageUrl" :alt="stadiumField('name')" class="w-full h-full object-cover opacity-60" />
      </div>
      <div class="relative z-10 text-center">
        <div class="text-3xl font-black text-white/20">{{ stadiumField('name').charAt(0) }}</div>
      </div>
      <div class="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-[#0f0b1a] to-transparent"></div>
    </div>
    <div class="p-4">
      <h3 class="text-sm font-bold text-white group-hover:text-worldcup-400 transition-colors truncate">{{ stadiumField('name') }}</h3>
      <div class="text-xs text-[#a2a1e0] mt-1">{{ stadiumField('city') }}, {{ stadiumField('country') }}</div>
      <div class="flex items-center gap-3 mt-2 text-[10px] text-[#a2a1e0]">
        <span class="flex items-center gap-1">
          <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"/>
          </svg>
          {{ formatCapacity(stadium.capacity) }}
        </span>
        <span v-if="stadium.openedYear">{{ t('stadiums.opened') }} {{ stadium.openedYear }}</span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Stadium } from '~/services/types'
import { getStadiumField } from '~/services/worldCupService'

const props = defineProps<{ stadium: Stadium }>()
defineEmits<{ click: [] }>()
const { t, locale } = useI18n()

function stadiumField(field: 'name' | 'city' | 'country' | 'description'): string {
  return getStadiumField(props.stadium, field, locale.value)
}

function formatCapacity(cap: number): string {
  return t('stadiums.capacityShort', { n: (cap / 1000).toFixed(0) })
}
</script>
