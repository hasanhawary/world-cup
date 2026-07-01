<template>
  <div v-if="links.length === 0" class="text-sm text-[#a2a1e0] italic py-4">
    {{ t('match.noWatchLink') }}
  </div>
  <div v-else class="space-y-2">
    <a v-for="link in links" :key="link.id" :href="link.url" target="_blank" rel="noopener noreferrer"
      class="flex items-center gap-3 p-3 rounded-xl bg-white/5 hover:bg-white/10 transition-all group border border-white/5">
      <div class="w-8 h-8 rounded-lg bg-worldcup-500/20 flex items-center justify-center text-worldcup-400 group-hover:scale-110 transition-transform">
        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z"/>
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
        </svg>
      </div>
      <div class="flex-1 min-w-0">
        <div class="text-sm font-medium text-white group-hover:text-worldcup-400 transition-colors">{{ link.platformName }}</div>
        <div v-if="link.countryCode !== 'ALL'" class="text-[10px] text-[#a2a1e0]">{{ link.countryCode }} {{ t('match.watchOnly') }}</div>
        <div v-else class="text-[10px] text-[#a2a1e0]">{{ t('match.watchWorldwide') }}</div>
      </div>
      <svg class="w-4 h-4 text-[#a2a1e0] group-hover:text-worldcup-400 transition-colors flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/>
      </svg>
    </a>
  </div>
</template>

<script setup lang="ts">
import type { StreamingLink } from '~/services/types'

defineProps<{
  links: StreamingLink[]
}>()
const { t } = useI18n()
</script>
