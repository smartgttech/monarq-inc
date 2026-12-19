<script setup lang="ts">
const c = useCopy({
  fr: { seoTitle: 'Démarrer un projet', seoDesc: 'Présentez votre idée à MONARQ et définissons ensemble le meilleur point de départ.', eyebrow: 'Nouveau projet', title: 'Transformons votre idée en solution concrète.', lead: 'Quatre étapes courtes pour nous présenter votre besoin.' },
  en: { seoTitle: 'Start a project', seoDesc: 'Present your idea to MONARQ and let’s define the best starting point together.', eyebrow: 'New project', title: 'Let’s turn your idea into a concrete solution.', lead: 'Four short steps to tell us about your need.' }
})
useSeoMeta({ title: () => c.value.seoTitle, description: () => c.value.seoDesc })
</script>
<template><div><PageHeroSimple :eyebrow="c.eyebrow" :title="c.title" :description="c.lead" /><ProjectRequestForm mode="projet" /></div></template>
