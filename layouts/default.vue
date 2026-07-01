<template>
  <div class="min-h-screen text-[#f6f8ff]" :dir="dir" :lang="locale">
    <nav class="fixed top-0 left-0 right-0 z-50 glass border-b border-white/5" aria-label="Primary navigation">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex items-center justify-between h-16">
          <NuxtLink to="/" class="flex items-center gap-3 group">
            <div class="w-9 h-9 rounded-2xl bg-gradient-to-br from-worldcup-400 to-gold-500 flex items-center justify-center text-xs font-black text-[#06101f] group-hover:scale-105 transition-transform">
              26
            </div>
            <span class="font-semibold text-lg hidden sm:block">
              <span class="gradient-text">{{ t('app.titleShort') }}</span>
            </span>
          </NuxtLink>

          <div class="hidden md:flex items-center gap-1">
            <NuxtLink v-for="link in navLinks" :key="link.to" :to="link.to"
              class="px-3 py-2 rounded-xl text-sm font-semibold transition-all hover:bg-white/5"
              :class="isActive(link.to) ? 'text-worldcup-400 bg-white/5' : 'text-[#a2a1e0]'">
              {{ link.label }}
            </NuxtLink>
          </div>

          <div class="flex items-center gap-2">
            <button type="button" @click="switchLanguage" class="min-h-10 px-3 rounded-xl text-xs font-bold bg-white/5 hover:bg-white/10 transition-colors border border-white/10 text-[#a2a1e0]" :title="locale === 'ar' ? t('language.switchToEn') : t('language.switchTo')">
              {{ locale === 'ar' ? t('language.en') : t('language.ar') }}
            </button>

            <button v-if="store.favoriteCountry.code" type="button" @click="showFavSelector = true"
              class="min-h-10 flex items-center gap-2 px-3 rounded-full glass-light text-sm hover:bg-white/10 transition-all">
              <img :src="store.favoriteCountry.flagUrl" :alt="store.favoriteCountry.name" class="w-5 h-5 rounded-full object-cover flag-shadow" />
              <span class="hidden sm:inline text-[#a2a1e0]">{{ store.favoriteCountry.name }}</span>
            </button>

            <button type="button" @click="mobileMenuOpen = !mobileMenuOpen" class="md:hidden min-h-10 min-w-10 p-2 rounded-lg hover:bg-white/5 transition-colors" :aria-expanded="mobileMenuOpen" :aria-label="t('nav.menu')">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path v-if="!mobileMenuOpen" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"/>
                <path v-else stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
              </svg>
            </button>
          </div>
        </div>
      </div>

      <div v-if="mobileMenuOpen" class="md:hidden border-t border-white/5">
        <div class="px-4 py-3 space-y-1">
          <NuxtLink v-for="link in navLinks" :key="link.to" :to="link.to" @click="mobileMenuOpen = false"
            class="block px-3 py-2 rounded-lg text-sm font-medium transition-colors hover:bg-white/5"
            :class="isActive(link.to) ? 'text-worldcup-400 bg-white/5' : 'text-[#a2a1e0]'">
            {{ link.label }}
          </NuxtLink>
          <button type="button" @click="switchLanguage(); mobileMenuOpen = false"
            class="w-full text-left px-3 py-2 rounded-lg text-sm font-medium text-[#a2a1e0] hover:bg-white/5 transition-colors">
            {{ locale === 'ar' ? t('language.en') : t('language.ar') }}
          </button>
        </div>
      </div>
    </nav>

    <main class="pt-16 pb-24 md:pb-0 min-h-screen">
      <slot />
    </main>

    <nav class="fixed bottom-0 left-0 right-0 z-50 md:hidden glass border-t border-white/10 px-2 py-2" aria-label="Mobile navigation">
      <div class="grid grid-cols-5 gap-1">
        <NuxtLink v-for="link in mobileNavLinks" :key="link.to" :to="link.to" class="min-h-14 rounded-2xl flex flex-col items-center justify-center gap-1 text-[11px] font-bold" :class="isActive(link.to) ? 'text-worldcup-400 bg-white/5' : 'text-[#a2a1e0]'">
          <span aria-hidden="true">{{ link.icon }}</span>
          <span>{{ link.label }}</span>
        </NuxtLink>
      </div>
    </nav>

    <footer class="border-t border-white/5 py-8 mt-16">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex flex-col md:flex-row items-center justify-between gap-4">
          <div class="text-sm text-[#a2a1e0]">
            {{ t('app.footer') }}
          </div>
          <div class="flex items-center gap-4 text-xs text-[#a2a1e0]">
            <span>{{ t('app.footerData') }}</span>
            <span>&middot;</span>
            <span>{{ t('app.footerTz') }}</span>
          </div>
        </div>
      </div>
    </footer>

    <FavoriteCountrySelector v-if="!store.favoriteCountry.code && !showFavSelector && !dismissedOnboarding"
      @close="dismissedOnboarding = true"
      @select="handleFavoriteSelect" />

    <FavoriteCountrySelector v-if="showFavSelector && store.favoriteCountry.code"
      :is-change="true"
      @close="showFavSelector = false"
      @select="handleFavoriteChange" />

    <ToastNotification />
    <DebugPanel />
  </div>
</template>

<script setup lang="ts">
import { useWorldCupStore } from '~/stores/worldCup'
import { useRoute } from 'vue-router'

const { t, locale, dir, initLocale, switchLanguage } = useI18n()
const { setDayjsLocale } = useTimezone()
const store = useWorldCupStore()
const route = useRoute()
const mobileMenuOpen = ref(false)
const showFavSelector = ref(false)
const dismissedOnboarding = ref(false)

const navLinks = computed(() => [
  { to: '/', label: t('nav.home') },
  { to: '/matches', label: t('nav.matches') },
  { to: '/egypt-road', label: t('nav.egypt') },
  { to: '/groups', label: t('nav.groups') },
  { to: '/bracket', label: t('nav.bracket') },
  { to: '/map', label: t('nav.map') },
  { to: '/favorites', label: t('nav.favorites') },
])

const mobileNavLinks = computed(() => [
  { to: '/', label: t('nav.home'), icon: '⌂' },
  { to: '/matches', label: t('nav.matches'), icon: '◷' },
  { to: '/egypt-road', label: t('nav.egypt'), icon: '◆' },
  { to: '/groups', label: t('nav.groups'), icon: '≡' },
  { to: '/favorites', label: t('nav.favorites'), icon: '★' },
])

function isActive(to: string): boolean {
  return route.path === to || route.path.startsWith(to + '/')
}

function handleFavoriteSelect(data: { code: string; name: string; flagUrl: string }) {
  store.setFavoriteCountry(data.code, data.name, data.flagUrl)
  showFavSelector.value = false
}

function handleFavoriteChange(data: { code: string; name: string; flagUrl: string }) {
  store.setFavoriteCountry(data.code, data.name, data.flagUrl)
  showFavSelector.value = false
}

onMounted(() => {
  initLocale()
  setDayjsLocale(locale.value)
  store.loadFavoriteFromStorage()
  useFavorites().loadFavorites()
  store.loadAllData()
  const dismissed = localStorage.getItem('wc_onboarding_dismissed')
  if (dismissed) dismissedOnboarding.value = true
})

watch(locale, (newLocale) => {
  setDayjsLocale(newLocale)
})

watch(dismissedOnboarding, (val) => {
  if (val) localStorage.setItem('wc_onboarding_dismissed', 'true')
})
</script>
