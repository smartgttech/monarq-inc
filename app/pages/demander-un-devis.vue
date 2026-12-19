<script setup lang="ts">
const c = useCopy({
  fr: { seoTitle: 'Demander un devis', seoDesc: 'Présentez votre besoin et obtenez une estimation adaptée.', eyebrow: 'Demande de devis', title: 'Construisons une estimation adaptée à votre besoin.', lead: 'Le budget indicatif est facultatif : il nous aide simplement à proposer la bonne approche.' },
  en: { seoTitle: 'Request a quote', seoDesc: 'Describe your need and get a tailored estimate.', eyebrow: 'Quote request', title: 'Let’s build an estimate that fits your need.', lead: 'The indicative budget is optional: it simply helps us propose the right approach.' }
})
useSeoMeta({ title: () => c.value.seoTitle, description: () => c.value.seoDesc })
</script>
<template><div><PageHeroSimple :eyebrow="c.eyebrow" :title="c.title" :description="c.lead" /><ProjectRequestForm mode="devis" /></div></template>
