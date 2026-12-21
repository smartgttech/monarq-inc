<script setup lang="ts">
const c = useCopy({
  fr: { eyebrow: 'Demande de devis', title: 'Construisons une estimation adaptée à votre besoin.', lead: 'Le budget indicatif est facultatif : il nous aide simplement à proposer la bonne approche.' },
  en: { eyebrow: 'Quote request', title: 'Let’s build an estimate that fits your need.', lead: 'The indicative budget is optional: it simply helps us propose the right approach.' }
})
usePageSeo('quote')
</script>
<template><div><PageHeroSimple :eyebrow="c.eyebrow" :title="c.title" :description="c.lead" /><ProjectRequestForm mode="devis" /></div></template>
