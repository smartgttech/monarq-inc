<script setup lang="ts">
const { locale } = useSitePreferences()
useSeoMeta({
  title: () => locale.value === 'fr' ? 'Construire ce qui compte' : 'Build what matters',
  description: () => locale.value === 'fr' ? 'Nous imaginons et construisons des produits numériques, des expériences et des systèmes qui rendent les ambitions possibles.' : 'We imagine and build digital products, meaningful experiences and systems that turn ambition into possibility.',
  ogLocale: () => locale.value === 'fr' ? 'fr_FR' : 'en_US'
})

</script>
<template>
  <div>
    <HomeHero />
    <HomePhilosophy />
    <HomeActivities />
    <HomeProducts />
    <HomeExpertises />
    <HomeProcess />
    <HomeWhy />
    <HomeCta />
  </div>
</template>
