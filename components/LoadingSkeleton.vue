<template>
  <div class="space-y-4">
    <div v-for="i in count" :key="i" class="glass rounded-2xl p-4 animate-pulse">
      <div class="flex items-center justify-between">
        <div class="h-3 bg-white/10 rounded w-20"></div>
        <div class="h-3 bg-white/10 rounded w-16"></div>
      </div>
      <div class="flex items-center justify-between mt-3">
        <div class="flex flex-col items-center gap-2">
          <div class="w-12 h-12 bg-white/10 rounded-full"></div>
          <div class="h-3 bg-white/10 rounded w-16"></div>
        </div>
        <div class="flex flex-col items-center gap-2">
          <div class="h-4 bg-white/10 rounded w-12"></div>
          <div class="h-3 bg-white/10 rounded w-24"></div>
        </div>
        <div class="flex flex-col items-center gap-2">
          <div class="w-12 h-12 bg-white/10 rounded-full"></div>
          <div class="h-3 bg-white/10 rounded w-16"></div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps<{ count?: number }>()
</script>
