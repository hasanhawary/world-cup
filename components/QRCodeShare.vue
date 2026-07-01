<template>
  <div class="flex flex-col items-center gap-2 p-4 bg-white/5 rounded-xl">
    <canvas ref="canvasRef" class="rounded-lg"></canvas>
    <button @click="downloadQR" class="text-xs text-[#a2a1e0] hover:text-worldcup-400 transition-colors">
      {{ t('match.downloadQR') }}
    </button>
  </div>
</template>

<script setup lang="ts">
import QRCode from 'qrcode'

const props = defineProps<{
  value: string
  size?: number
}>()

const { t } = useI18n()
const canvasRef = ref<HTMLCanvasElement | null>(null)

onMounted(async () => {
  if (canvasRef.value && props.value) {
    try {
      await QRCode.toCanvas(canvasRef.value, props.value, {
        width: props.size || 160,
        margin: 1,
        color: { dark: '#ffffff', light: '#0f0b1a' }
      })
    } catch {
      // silently fail
    }
  }
})

function downloadQR() {
  if (!canvasRef.value) return
  const link = document.createElement('a')
  link.download = 'world-cup-qr.png'
  link.href = canvasRef.value.toDataURL()
  link.click()
}
</script>
