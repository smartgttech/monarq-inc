<script setup lang="ts">
const c = useCopy({
  fr: { eyebrow: 'Nouveau projet', title: 'Transformons votre idée en solution concrète.', lead: 'Quatre étapes courtes pour nous présenter votre besoin.' },
  en: { eyebrow: 'New project', title: 'Let’s turn your idea into a concrete solution.', lead: 'Four short steps to tell us about your need.' }
})
usePageSeo('project')
</script>
<template><div><PageHeroSimple :eyebrow="c.eyebrow" :title="c.title" :description="c.lead" /><ProjectRequestForm mode="projet" /></div></template>
