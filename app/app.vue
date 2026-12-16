<script setup lang="ts">
const { public: { siteUrl } } = useRuntimeConfig()
const route = useRoute()
useSeoMeta({ ogSiteName: 'MONARQ', ogType: 'website', ogLocale: 'fr_FR', ogUrl: () => siteUrl + route.path, twitterCard: 'summary' })
useHead({
  link: [{ rel: 'canonical', href: () => siteUrl + route.path }],
  script: [{ type: 'application/ld+json', innerHTML: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Organization', name: 'MONARQ', url: siteUrl, slogan: 'Construire ce qui compte.' }) }]
})
</script>
<template><NuxtLayout><NuxtPage /></NuxtLayout></template>
