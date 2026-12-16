<script setup lang="ts">
useSeoMeta({ title: 'Expertises', description: 'Découvrez les expertises MONARQ en produits numériques, studio et systèmes.' })
</script>
<template>
  <div>
    <section class="page-hero section-dark"><div class="container" v-reveal><p class="eyebrow">Expertises</p><h1 class="display">La technologie au service des organisations.</h1><p class="lead">Trois activités complémentaires pour concevoir, construire et faire évoluer les solutions qui comptent.</p></div></section>
    <section class="section section-light"><div class="container interior-grid">
      <article v-reveal><span>01</span><h2>MONARQ Products</h2><p>Nous concevons, lançons et exploitons nos propres plateformes et technologies spécialisées.</p><NuxtLink to="/expertises/products" class="text-link">Découvrir Products ↗</NuxtLink></article>
      <article v-reveal><span>02</span><h2>MONARQ Studio</h2><p>Nous construisons les produits numériques des entreprises, de la stratégie au lancement.</p><NuxtLink to="/expertises/studio" class="text-link">Découvrir Studio ↗</NuxtLink></article>
      <article v-reveal><span>03</span><h2>MONARQ Systems</h2><p>Nous modernisons les systèmes, automatisons les opérations et intégrons l'intelligence artificielle.</p><NuxtLink to="/expertises/systems" class="text-link">Découvrir Systems ↗</NuxtLink></article>
    </div></section>
    <section class="section section-lavender"><div class="container"><h2 class="section-title">Comment nous collaborons.</h2><ol class="steps"><li>Cadrage du besoin</li><li>Proposition et planning</li><li>Réalisation par étapes</li><li>Suivi et évolution</li></ol><NuxtLink to="/demander-un-projet" class="button button-dark">Démarrer un projet</NuxtLink></div></section>
  </div>
</template>
