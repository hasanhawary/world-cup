<template>
  <div class="glass rounded-2xl p-4 h-full">
    <div ref="mapContainer" class="w-full h-full min-h-[300px] rounded-xl"></div>
  </div>
</template>

<script setup lang="ts">
import L from 'leaflet'
import type { Match, Stadium } from '~/services/types'
import { getStadiumField } from '~/services/worldCupService'

const props = defineProps<{
  stadiums: Stadium[]
  matches?: Match[]
  highlightTeam?: string
  date?: string
}>()

const { t, locale } = useI18n()
const emit = defineEmits<{
  stadiumClick: [stadium: Stadium]
}>()

const mapContainer = ref<HTMLDivElement | null>(null)
let map: L.Map | null = null
let markers: L.LayerGroup | null = null

const filteredStadiums = computed(() => {
  if (!props.matches?.length || (!props.highlightTeam && !props.date)) return props.stadiums
  const formatter = new Intl.DateTimeFormat('en-CA', { timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone, year: 'numeric', month: '2-digit', day: '2-digit' })
  const stadiumIds = new Set(props.matches.filter(match => {
    const teamMatches = !props.highlightTeam || match.homeTeamCode === props.highlightTeam || match.awayTeamCode === props.highlightTeam
    const dateMatches = !props.date || formatter.format(new Date(match.kickoffAtUtc)) === props.date
    return teamMatches && dateMatches
  }).map(match => match.stadiumId))
  return props.stadiums.filter(stadium => stadiumIds.has(stadium.id))
})

function initMap() {
  if (!mapContainer.value || map) return

  map = L.map(mapContainer.value, {
    center: [38.5, -97.5],
    zoom: 3,
    zoomControl: false,
    attributionControl: false
  })

  L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
    maxZoom: 18,
  }).addTo(map)

  markers = L.layerGroup().addTo(map)
  renderMarkers()
}

function renderMarkers() {
  if (!map || !markers) return
  markers.clearLayers()

  filteredStadiums.value.forEach(stadium => {
    const marker = L.circleMarker([stadium.latitude, stadium.longitude], {
      radius: props.highlightTeam === 'EGY' ? 13 : 10,
      fillColor: '#4ea7ff',
      color: '#4ea7ff',
      weight: 2,
      opacity: 1,
      fillOpacity: 0.3
    }).addTo(markers!)

    marker.bindPopup(`
      <div style="font-family: Inter, sans-serif; color: #f0f1fa;">
        <div style="font-weight: 700; font-size: 14px; margin-bottom: 4px;">${getStadiumField(stadium, 'name', locale.value)}</div>
        <div style="font-size: 12px; color: #a2a1e0;">${getStadiumField(stadium, 'city', locale.value)}, ${getStadiumField(stadium, 'country', locale.value)}</div>
        <div style="font-size: 12px; color: #a2a1e0;">${t('stadiums.capacity')}: ${t('stadiums.capacityShort', { n: (stadium.capacity / 1000).toFixed(0) })}</div>
      </div>
    `)

    marker.on('click', () => {
      emit('stadiumClick', stadium)
    })
  })

}

watch(() => [props.stadiums, props.matches, props.highlightTeam, props.date], renderMarkers, { deep: true })

onMounted(() => {
  nextTick(initMap)
})

onUnmounted(() => {
  if (map) {
    map.remove()
    map = null
  }
})
</script>
