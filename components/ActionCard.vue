<template>
  <div class="glass rounded-2xl p-5 card-hover cursor-pointer" @click="$emit('click')">
    <div class="flex items-center gap-3 mb-3">
      <div class="w-10 h-10 rounded-full" :class="iconBg" :style="iconStyle">
        <slot name="icon">
          <svg class="w-5 h-5" :class="iconColor" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" :d="iconPath"/>
          </svg>
        </slot>
      </div>
      <div class="flex-1 min-w-0">
        <h3 class="text-sm font-semibold text-white truncate">{{ title }}</h3>
        <p class="text-xs text-[#a2a1e0] truncate">{{ description }}</p>
      </div>
      <svg class="w-4 h-4 text-[#a2a1e0] flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/>
      </svg>
    </div>
    <slot />
  </div>
</template>

<script setup lang="ts">
defineProps<{
  title: string
  description: string
  iconBg?: string
  iconColor?: string
  iconPath?: string
  iconStyle?: any
}>()

defineEmits<{ click: [] }>()
</script>
