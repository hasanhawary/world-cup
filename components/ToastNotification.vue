<template>
  <Teleport to="body">
    <div class="fixed top-20 right-4 z-[200] flex flex-col gap-2 pointer-events-none" :dir="isRtl ? 'rtl' : 'ltr'">
      <TransitionGroup name="toast">
        <div v-for="toast in toasts" :key="toast.id"
          class="pointer-events-auto px-4 py-3 rounded-xl text-sm font-medium shadow-2xl backdrop-blur-xl transition-all max-w-sm"
          :class="toastBg(toast.type)"
          :style="{ animation: 'slideIn 0.3s ease-out' }">
          <div class="flex items-center gap-2">
            <span v-if="toast.type === 'success'" class="text-green-400">✓</span>
            <span v-else-if="toast.type === 'error'" class="text-red-400">✕</span>
            <span v-else class="text-worldcup-400">ⓘ</span>
            <span>{{ toast.message }}</span>
          </div>
        </div>
      </TransitionGroup>
    </div>
  </Teleport>
</template>

<script setup lang="ts">
import { useToast } from '~/composables/useToast'

const { toasts } = useToast()
const { isRtl } = useI18n()

function toastBg(type: string): string {
  const map: Record<string, string> = {
    success: 'bg-green-500/20 border border-green-500/30 text-green-200',
    error: 'bg-red-500/20 border border-red-500/30 text-red-200',
    info: 'bg-worldcup-500/20 border border-worldcup-500/30 text-worldcup-200'
  }
  return map[type] || map.info
}
</script>

<style scoped>
.toast-enter-active { transition: all 0.3s ease-out; }
.toast-leave-active { transition: all 0.3s ease-in; }
.toast-enter-from { opacity: 0; transform: translateX(40px); }
.toast-leave-to { opacity: 0; transform: translateX(40px); }

@keyframes slideIn {
  from { opacity: 0; transform: translateX(40px); }
  to { opacity: 1; transform: translateX(0); }
}
</style>
