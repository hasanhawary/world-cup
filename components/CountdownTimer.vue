<template>
  <div class="glass rounded-2xl p-6 text-center" :class="{ 'animate-pulse': loading }">
    <template v-if="expired">
      <div class="text-2xl font-bold text-gold-500">{{ t('match.matchHere') }}</div>
      <div class="text-sm text-[#a2a1e0] mt-1">{{ t('match.matchStarting') }}</div>
    </template>
    <template v-else>
      <div class="text-xs text-[#a2a1e0] uppercase tracking-wider mb-2">{{ label || t('match.untilMatch') }}</div>
      <div class="flex items-center justify-center gap-3 md:gap-5">
        <div v-for="unit in units" :key="unit.label" class="flex flex-col items-center">
          <div class="text-2xl md:text-4xl font-black tabular-nums text-white">{{ pad(unit.value) }}</div>
          <div class="text-[10px] text-[#a2a1e0] uppercase tracking-wider mt-0.5">{{ unit.label }}</div>
        </div>
      </div>
    </template>
  </div>
</template>

<script setup lang="ts">
import { useTimezone } from '~/composables/useTimezone'

const props = defineProps<{
  targetUtc: string
  label?: string
}>()

const { t } = useI18n()
const { getCountdownParts } = useTimezone()

const interval = ref<NodeJS.Timeout | null>(null)
const parts = ref(getCountdownParts(props.targetUtc))
const loading = ref(false)

function tick() {
  parts.value = getCountdownParts(props.targetUtc)
}

onMounted(() => {
  tick()
  interval.value = setInterval(tick, 1000)
})

onUnmounted(() => {
  if (interval.value) clearInterval(interval.value)
})

const expired = computed(() => parts.value.expired)

const units = computed(() => [
  { value: parts.value.days, label: t('match.days') },
  { value: parts.value.hours, label: t('match.hours') },
  { value: parts.value.minutes, label: t('match.minutes') },
  { value: parts.value.seconds, label: t('match.seconds') },
])

function pad(n: number): string {
  return String(n).padStart(2, '0')
}
</script>
