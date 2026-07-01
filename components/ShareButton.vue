<template>
  <button type="button" class="share-btn" @click="handleShare" :aria-label="label || t('match.share')">
    <svg class="share-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z"/>
    </svg>
    <span>{{ label || t('match.share') }}</span>
  </button>
</template>

<script setup lang="ts">
import { useShare } from '~/composables/useShare'
import { useToast } from '~/composables/useToast'

const props = defineProps<{
  url: string
  title: string
  label?: string
}>()

const { t } = useI18n()
const { shareMatch, copyToClipboard } = useShare()
const { success } = useToast()

async function handleShare() {
  const matchId = props.url.split('/matches/')[1] || props.url
  const shared = await shareMatch(matchId, props.title, typeof window !== 'undefined' ? `${window.location.origin}${props.url}` : props.url)
  if (!shared) {
    const ok = await copyToClipboard(props.url)
    if (ok) success(t('toast.linkCopied'))
  }
}
</script>

<style scoped>
.share-btn {
  display: inline-flex;
  align-items: center;
  gap: .4rem;
  min-height: 2.5rem;
  padding: 0 .75rem;
  border-radius: .75rem;
  border: 1px solid var(--color-border);
  background: rgba(255,255,255,.05);
  color: var(--color-text-primary);
  font-size: .82rem;
  cursor: pointer;
  transition: background .15s;
}
.share-btn:hover { background: rgba(255,255,255,.09); }
.share-icon { width: 1rem; height: 1rem; }
</style>
