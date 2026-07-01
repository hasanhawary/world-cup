<template>
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
    <h1 class="text-2xl md:text-3xl font-black text-white mb-6">{{ t('stadiums.title') }}</h1>

    <LoadingSkeleton v-if="store.loading" count="6" />
    <div v-else-if="store.allStadiums.length === 0" class="text-center py-12 text-[#a2a1e0]">{{ t('stadiums.noData') }}</div>
    <div v-else class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
      <StadiumCard v-for="stadium in store.allStadiums" :key="stadium.id" :stadium="stadium" @click="router.push(`/stadiums/${stadium.slug}`)" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { useWorldCupStore } from '~/stores/worldCup'
import { useRouter } from 'vue-router'

const { t } = useI18n()
const store = useWorldCupStore()
const router = useRouter()

useHead({ title: () => `${t('stadiums.title')} - ${t('app.title')}` })
</script>
