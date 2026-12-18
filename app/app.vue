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
  slogan: 'Construire ce qui compte.',
  description: 'Independent Technology Company : MONARQ conçoit ses propres produits, construit ceux des entreprises et transforme leurs systèmes.',
  email: 'contact@monarq.com'
}))
// Schéma WebSite : aide les moteurs à associer le nom de marque au domaine
const websiteSchema = computed(() => ({ '@context': 'https://schema.org', '@type': 'WebSite', name: 'MONARQ', url: siteUrl || undefined, inLanguage: 'fr' }))
// Image de partage dédiée (1200×630) : le logo carré rognait mal sur les réseaux sociaux
const ogImageUrl = computed(() => siteUrl ? `${siteUrl.replace(/\/$/, '')}/brand/og-image.png` : undefined)
useSeoMeta({
  ogSiteName: 'MONARQ',
  ogType: 'website',
  ogLocale: 'fr_FR',
  ogUrl: () => canonicalUrl.value,
  ogImage: () => ogImageUrl.value,
  ogImageWidth: 1200,
  ogImageHeight: 630,
  ogImageAlt: 'MONARQ — Construire ce qui compte.',
  twitterCard: 'summary_large_image',
  twitterImage: () => ogImageUrl.value,
  robots: 'index, follow, max-image-preview:large'
})
useHead({
  link: computed(() => canonicalUrl.value ? [{ rel: 'canonical', href: canonicalUrl.value }] : []),
  script: [
    { type: 'application/ld+json', innerHTML: JSON.stringify(organizationSchema.value) },
    { type: 'application/ld+json', innerHTML: JSON.stringify(websiteSchema.value) }
  ]
})
</script>
<template><NuxtLayout><NuxtPage /></NuxtLayout></template>
