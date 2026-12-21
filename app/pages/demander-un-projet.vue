<script setup lang="ts">
const c = useCopy({
  fr: { eyebrow: 'Nouveau projet', title: 'Parlez-nous de votre projet.', lead: 'Quatre étapes courtes pour nous présenter votre besoin.' },
  en: { eyebrow: 'New project', title: 'Let’s turn your idea into a concrete solution.', lead: 'Four short steps to tell us about your need.' }
})
usePageSeo('project')
</script>
<template><div><PageHeroSimple :eyebrow="c.eyebrow" :title="c.title" :description="c.lead" /><ProjectRequestForm /></div></template>
