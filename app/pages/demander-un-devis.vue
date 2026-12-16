<script setup lang="ts">
useSeoMeta({ title: 'Demander un devis', description: 'Présentez votre besoin et obtenez une estimation adaptée.' })
</script>
<template>
  <div>
    <section class="page-hero section-dark"><div class="container" v-reveal><p class="eyebrow">Demande de devis</p><h1 class="display">Construisons une estimation adaptée à votre besoin.</h1></div></section>
    <ProjectRequestForm mode="devis" />
  </div>
</template>
