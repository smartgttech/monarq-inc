<script setup lang="ts">
const { public: { siteUrl, gscVerification } } = useRuntimeConfig()
const route = useRoute()
const { locale } = useSitePreferences()
const base = computed(() => (siteUrl || '').replace(/\/$/, ''))
// Canonique = l'adresse de la page affichée, dans sa propre langue (chaque version se désigne elle-même)
const canonicalUrl = computed(() => siteUrl ? `${base.value}${route.path}` : undefined)
// hreflang : chaque page déclare ses deux versions + x-default (français). Chaque version doit pointer vers l'autre (réciprocité).
const alternates = computed(() => {
  if (!siteUrl) return []
  const bare = stripLocale(route.path)
  const fr = `${base.value}${localizePath(bare, 'fr')}`
  return [
    { rel: 'alternate', hreflang: 'fr', href: fr },
    { rel: 'alternate', hreflang: 'en', href: `${base.value}${localizePath(bare, 'en')}` },
    { rel: 'alternate', hreflang: 'x-default', href: fr }
  ]
})
const isFr = computed(() => locale.value === 'fr')
const slogan = computed(() => isFr.value ? 'Construire ce qui compte.' : 'Build what matters.')
const organizationSchema = computed(() => ({
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'MONARQ',
  legalName: site.legalName,
  url: siteUrl ? `${base.value}${localizePath('/', locale.value)}` : undefined,
  logo: siteUrl ? `${siteUrl.replace(/\/$/, '')}/brand/monarq-logo.png` : undefined,
  slogan: slogan.value,
  description: isFr.value
    ? 'Entreprise technologique indépendante : MONARQ conçoit ses propres produits SaaS, développe des applications web sur mesure et modernise les systèmes des entreprises.'
    : 'Independent technology company: MONARQ builds its own SaaS products, develops custom web applications and modernises businesses’ systems.',
  email: site.email,
  address: { '@type': 'PostalAddress', addressLocality: 'Bekoko', addressRegion: 'Littoral', addressCountry: 'CM' },
  areaServed: { '@type': 'Country', name: isFr.value ? 'Cameroun' : 'Cameroon' },
  knowsAbout: isFr.value
    ? ['développement logiciel sur mesure', 'plateformes SaaS', 'applications web', 'automatisation des processus', 'intelligence artificielle', 'intégration d’API', 'modernisation de systèmes d’information', 'UX/UI']
    : ['custom software development', 'SaaS platforms', 'web applications', 'process automation', 'artificial intelligence', 'API integration', 'information system modernisation', 'UX/UI'],
  sameAs: site.socials.map(s => s.url)
}))
// Schéma WebSite : aide les moteurs à associer le nom de marque au domaine
const websiteSchema = computed(() => ({ '@context': 'https://schema.org', '@type': 'WebSite', name: 'MONARQ', url: siteUrl ? `${base.value}${localizePath('/', locale.value)}` : undefined, inLanguage: locale.value }))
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
  meta: computed(() => [
    ...(gscVerification ? [{ name: 'google-site-verification', content: gscVerification }] : []),
    // Langue alternative pour les aperçus de partage (Facebook, LinkedIn)
    { property: 'og:locale:alternate', content: isFr.value ? 'en_US' : 'fr_FR' }
  ]),
  link: computed(() => [...(canonicalUrl.value ? [{ rel: 'canonical', href: canonicalUrl.value }] : []), ...alternates.value]),
  script: computed(() => [
    { type: 'application/ld+json', innerHTML: JSON.stringify(organizationSchema.value) },
    { type: 'application/ld+json', innerHTML: JSON.stringify(websiteSchema.value) }
  ])
})
</script>
<template><NuxtLayout><NuxtPage /></NuxtLayout></template>
