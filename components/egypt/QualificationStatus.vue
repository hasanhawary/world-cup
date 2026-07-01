<template>
  <div class="qualification-status" :class="statusClass">
    <strong>{{ title }}</strong>
    <p>{{ explanation }}</p>
  </div>
</template>

<script setup lang="ts">
const props = defineProps<{ status: 'QUALIFIED' | 'CAN_QUALIFY' | 'ELIMINATED' | 'WAITING' | 'NOT_AVAILABLE' | 'UNKNOWN' }>()
const { t } = useI18n()
const title = computed(() => t(`qualification.status.${props.status}`))
const explanation = computed(() => t(`qualification.explanation.${props.status}`))
const statusClass = computed(() => `status-${props.status.toLowerCase()}`)
</script>

<style scoped>
.qualification-status { border: 1px solid var(--color-border); border-radius: var(--radius-lg); padding: 1rem; background: rgba(255,255,255,.04); }
.qualification-status strong { display: block; margin-bottom: .25rem; font-size: 1rem; }
.qualification-status p { color: var(--color-text-secondary); font-size: .9rem; }
.status-qualified { border-color: rgba(43,213,118,.25); }
.status-eliminated { border-color: rgba(255,59,92,.25); }
.status-can_qualify, .status-waiting { border-color: rgba(244,184,74,.25); }
</style>
