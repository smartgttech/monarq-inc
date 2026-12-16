<script setup lang="ts">
const { public: { siteUrl } } = useRuntimeConfig()
const route = useRoute()
const canonicalUrl = computed(() => siteUrl ? `${siteUrl.replace(/\/$/, '')}${route.path}` : undefined)
const organizationSchema = computed(() => ({
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'MONARQ',
  url: siteUrl || undefined,
  logo: siteUrl ? `${siteUrl.replace(/\/$/, '')}/brand/monarq-logo.png` : undefined,
  slogan: 'Build what matters',
  description: 'Agence de solutions digitales : produits numériques, développement sur mesure et modernisation des systèmes.'
}))
useSeoMeta({
  ogSiteName: 'MONARQ',
  ogType: 'website',
  ogLocale: 'fr_FR',
  ogUrl: () => canonicalUrl.value,
  ogImage: () => siteUrl ? `${siteUrl.replace(/\/$/, '')}/brand/monarq-logo.png` : undefined,
  ogImageAlt: 'MONARQ — Build what matters',
  twitterCard: 'summary_large_image',
  robots: 'index, follow, max-image-preview:large'
})
useHead({
  link: computed(() => canonicalUrl.value ? [{ rel: 'canonical', href: canonicalUrl.value }] : []),
  script: [{ type: 'application/ld+json', innerHTML: JSON.stringify(organizationSchema.value) }]
})
</script>
<template><NuxtLayout><NuxtPage /></NuxtLayout></template>
