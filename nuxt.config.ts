export default defineNuxtConfig({
  compatibilityDate: '2024-11-01',
  devtools: { enabled: true },
  modules: ['@pinia/nuxt', '@nuxtjs/tailwindcss'],
  css: ['~/assets/css/main.css'],
  runtimeConfig: {
    footballDataApiToken: process.env.FOOTBALL_DATA_API_TOKEN || '97557f406559451398337f2e33f0fc6c',
    footballDataBaseUrl: process.env.FOOTBALL_DATA_BASE_URL || 'https://api.football-data.org/v4',
    footballDataCompetition: process.env.FOOTBALL_DATA_COMPETITION || 'WC',
    public: {
      defaultTimezone: process.env.NUXT_PUBLIC_DEFAULT_TIMEZONE || 'Africa/Cairo',
      defaultCountry: process.env.NUXT_PUBLIC_DEFAULT_COUNTRY || 'Egypt',
    },
  },
  app: {
    head: {
      title: 'World Cup Interactive Hub',
      meta: [
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { charset: 'utf-8' },
        { name: 'description', content: 'World Cup 2026 dashboard with verified provider data, local timezone fixtures, Egypt experience, groups, bracket, favorites, and interactive host-city map.' },
        { property: 'og:title', content: 'World Cup Interactive Hub' },
        { property: 'og:description', content: 'World Cup 2026 fixtures, live states, Egypt, groups, bracket, favorites, and host-city map.' },
        { property: 'og:type', content: 'website' },
        { name: 'twitter:card', content: 'summary_large_image' }
      ],
      link: [
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' },
        { rel: 'stylesheet', href: 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css' }
      ]
    }
  },
  typescript: { strict: true }
})
