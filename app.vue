<template>
  <div>
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
  </div>
</template>

<script setup lang="ts">
const { t, locale } = useI18n()

useHead({
  htmlAttrs: computed(() => ({
    lang: locale.value,
    dir: locale.value === 'ar' ? 'rtl' : 'ltr'
  })),
  titleTemplate: (titleChunk) => {
    return titleChunk ? `${titleChunk} | ${t('app.title')}` : t('app.title')
  },
  meta: [
    { name: 'description', content: computed(() => t('app.description')) },
    { property: 'og:title', content: computed(() => t('app.title')) },
    { property: 'og:description', content: computed(() => t('app.description')) },
  ]
})
</script>
