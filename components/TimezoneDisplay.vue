<template>
  <div class="flex items-center gap-2 text-xs">
    <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>
    </svg>
    <span>{{ label }}</span>
    <span class="text-[10px] opacity-60">{{ tz }}</span>
  </div>
</template>

<script setup lang="ts">
const props = defineProps<{
  utc: string
  showEgypt?: boolean
}>()

const { t } = useI18n()
const { formatUserTime, getUserTimezone, formatEgyptTime, getEgyptOffset } = useTimezone()

const label = computed(() => {
  if (props.showEgypt) return formatEgyptTime(props.utc)
  return formatUserTime(props.utc)
})

const tz = computed(() => {
  if (props.showEgypt) return `${t('times.egypt')} (${getEgyptOffset()})`
  return getUserTimezone()
})
</script>
