<template>
  <div class="flex items-center gap-2">
    <img :src="src" :alt="alt" class="rounded-full object-cover flag-shadow"
         :class="[sizeClass]" @error="handleError" />
    <div v-if="showName" class="text-sm font-medium text-white truncate">{{ alt }}</div>
  </div>
</template>

<script setup lang="ts">
const props = defineProps<{
  src: string
  alt: string
  size?: 'sm' | 'md' | 'lg' | 'xl'
  showName?: boolean
}>()

const sizeClass = computed(() => {
  const sizes = { sm: 'w-5 h-5', md: 'w-8 h-8', lg: 'w-10 h-10', xl: 'w-14 h-14' }
  return sizes[props.size || 'md'] || sizes.md
})

function handleError(e: Event) {
  const target = e.target as HTMLImageElement
  target.style.display = 'none'
}
</script>
