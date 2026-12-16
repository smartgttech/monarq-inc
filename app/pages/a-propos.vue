<script setup lang="ts">
useSeoMeta({ title: 'À propos', description: 'Découvrez la vision, la mission et la philosophie de MONARQ.' })
</script>
<template>
  <div>
    <section class="page-hero section-dark"><div class="container" v-reveal><p class="eyebrow">À propos</p><h1 class="display">Une entreprise indépendante qui construit des technologies.</h1><p class="lead">MONARQ conçoit ses propres produits et accompagne les organisations dans la transformation de leurs idées et systèmes.</p></div></section>
    <section class="section section-light"><div class="container about-grid"><article v-reveal><span>Notre vision</span><h2>Faire de la technologie un avantage clair, utile et durable.</h2></article><article v-reveal><span>Notre mission</span><h2>Comprendre les problèmes réels, concevoir les bonnes solutions et les rendre évolutives.</h2></article></div></section>
    <section class="section section-lavender"><div class="container"><p class="eyebrow">Nos valeurs</p><div class="values-grid"><article v-reveal><strong>01</strong><h3>Utilité</h3><p>Chaque fonctionnalité doit servir un objectif réel.</p></article><article v-reveal><strong>02</strong><h3>Exigence</h3><p>Nous construisons pour la qualité, la fiabilité et le temps long.</p></article><article v-reveal><strong>03</strong><h3>Clarté</h3><p>Nous rendons les décisions complexes compréhensibles.</p></article><article v-reveal><strong>04</strong><h3>Évolution</h3><p>Nous concevons des systèmes capables de grandir.</p></article></div></div></section>
  </div>
</template>
