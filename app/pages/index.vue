<script setup lang="ts">
const { locale } = useSitePreferences()
usePageSeo('home')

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
    <FinalCta context="home" />
  </div>
</template>
