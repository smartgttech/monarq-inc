<script setup lang="ts">
const route = useRoute()
const product = products.find(p => p.slug === route.params.slug)
if (!product) throw createError({ statusCode: 404, statusMessage: 'Produit introuvable', fatal: true })
useSeoMeta({ title: product.name, description: product.text, ogTitle: product.name, ogDescription: product.text })
</script>
<template>
  <div v-if="product">
    <section class="page-hero section-dark"><div class="container"><p>{{ product.status }}</p><h1 class="display">{{ product.name }}</h1><p class="lead">{{ product.text }}</p></div></section>
    <section class="section section-light"><div class="container legal-copy">
      <h2>Domaine d’activité</h2><p>{{ product.domain }}</p>
      <a v-if="product.url" :href="product.url" class="button button-dark" rel="noopener">Ouvrir la plateforme</a>
      <NuxtLink v-else to="/contact" class="button button-dark">Nous interroger sur ce produit</NuxtLink>
    </div></section>
  </div>
</template>
