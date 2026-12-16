<script setup lang="ts">
useSeoMeta({ title: 'Produits', description: 'Découvrez les produits conçus et exploités par MONARQ.' })
const active = ref('Tous')
const categories = ['Tous', 'SaaS', 'Technologie', 'Réservation', 'Collaboration']
const filtered = computed(() => active.value === 'Tous' ? products : products.filter(p => p.category === active.value))
</script>
<template>
  <div>
    <section class="page-hero section-dark"><div class="container" v-reveal><p class="eyebrow">MONARQ Products</p><h1 class="display">Des idées transformées en produits.</h1><p class="lead">Nous concevons, développons et faisons évoluer des technologies pensées pour produire un impact réel.</p></div></section>
    <section class="section section-light"><div class="container">
      <div class="filters" aria-label="Filtrer les produits"><button v-for="category in categories" :key="category" :class="{active:active===category}" @click="active=category">{{ category }}</button></div>
      <div class="catalog-grid"><article v-for="product in filtered" :key="product.name" v-reveal><div class="catalog-visual"><span>{{ product.name }}</span></div><div class="catalog-info"><span class="status">{{ product.status }}</span><h2>{{ product.name }}</h2><p>{{ product.text }}</p><NuxtLink :to="`/produits/${product.slug}`" class="text-link">Découvrir {{ product.name }}</NuxtLink></div></article></div>
    </div></section>
  </div>
</template>
