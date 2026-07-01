<template>
  <button type="button" class="favorite-button" :aria-pressed="active" :aria-label="label" @click.stop="toggle">
    <span aria-hidden="true">{{ active ? '★' : '☆' }}</span>
  </button>
</template>

<script setup lang="ts">
const props = defineProps<{ id: string; type: 'team' | 'match'; label?: string }>()
const { isFavorite, toggleFavorite } = useFavorites()
const active = computed(() => isFavorite(props.type, props.id))
function toggle() { toggleFavorite(props.type, props.id) }
</script>

<style scoped>
.favorite-button {
  min-width: 2.5rem;
  min-height: 2.5rem;
  border-radius: 999px;
  border: 1px solid var(--color-border);
  background: rgba(255,255,255,.05);
  color: var(--color-warning);
  font-size: 1.1rem;
  transition: transform .2s ease, background .2s ease;
}
.favorite-button:hover { transform: translateY(-1px); background: rgba(255,255,255,.09); }
</style>
