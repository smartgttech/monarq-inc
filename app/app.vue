<script setup lang="ts">
const { public: { siteUrl } } = useRuntimeConfig()
const route = useRoute()
const { locale } = useSitePreferences()
const canonicalUrl = computed(() => siteUrl ? `${siteUrl.replace(/\/$/, '')}${route.path}` : undefined)
const isFr = computed(() => locale.value === 'fr')
const slogan = computed(() => isFr.value ? 'Construire ce qui compte.' : 'Build what matters.')
const organizationSchema = computed(() => ({
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'MONARQ',
  legalName: site.legalName,
  url: siteUrl || undefined,
  logo: siteUrl ? `${siteUrl.replace(/\/$/, '')}/brand/monarq-logo.png` : undefined,
  slogan: slogan.value,
  description: isFr.value
    ? 'Independent Technology Company : MONARQ conçoit ses propres produits, construit ceux des entreprises et transforme leurs systèmes.'
    : 'Independent Technology Company: MONARQ designs its own products, builds those of businesses and transforms their systems.',
  email: site.email,
  address: { '@type': 'PostalAddress', addressLocality: 'Bekoko', addressRegion: 'Littoral', addressCountry: 'CM' },
  sameAs: site.socials.map(s => s.url)
}))
// Schéma WebSite : aide les moteurs à associer le nom de marque au domaine
const websiteSchema = computed(() => ({ '@context': 'https://schema.org', '@type': 'WebSite', name: 'MONARQ', url: siteUrl || undefined, inLanguage: locale.value }))
// Image de partage dédiée (1200×630) : le logo carré rognait mal sur les réseaux sociaux
const ogImageUrl = computed(() => siteUrl ? `${siteUrl.replace(/\/$/, '')}/brand/og-image.png` : undefined)
useSeoMeta({
  ogSiteName: 'MONARQ',
  ogType: 'website',
  ogLocale: () => isFr.value ? 'fr_FR' : 'en_US',
  ogUrl: () => canonicalUrl.value,
  ogImage: () => ogImageUrl.value,
  ogImageWidth: 1200,
  ogImageHeight: 630,
  ogImageAlt: () => `MONARQ — ${slogan.value}`,
  twitterCard: 'summary_large_image',
  twitterImage: () => ogImageUrl.value,
  robots: 'index, follow, max-image-preview:large'
})
useHead({
  link: computed(() => canonicalUrl.value ? [{ rel: 'canonical', href: canonicalUrl.value }] : []),
  script: computed(() => [
    { type: 'application/ld+json', innerHTML: JSON.stringify(organizationSchema.value) },
    { type: 'application/ld+json', innerHTML: JSON.stringify(websiteSchema.value) }
  ])
})
</script>
<template><NuxtLayout><NuxtPage /></NuxtLayout></template>
