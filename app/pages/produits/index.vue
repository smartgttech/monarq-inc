<script setup lang="ts">
/** Catalogue produits : hero principal (architecture landing), filtres par catégorie, cartes avec statut. */
const { locale } = useSitePreferences()
const c = useCopy({
  fr: {
    seoTitle: 'Produits', seoDesc: 'Découvrez les produits conçus et exploités par MONARQ.',
    eyebrow: 'MONARQ Products', title: 'Des idées transformées', accent: 'en produits.',
    lead: 'Nous concevons, développons et faisons évoluer des technologies pensées pour produire un impact réel.',
    note: 'DES IDÉES, DES PRODUITS', cta: 'Voir le catalogue', ctaTalk: 'Proposer une idée',
    filters: 'Filtrer les produits', discover: 'Découvrir',
    cats: { Tous: 'Tous', SaaS: 'SaaS', Technologie: 'Technologie', Réservation: 'Réservation', Collaboration: 'Collaboration' }
  },
  en: {
    seoTitle: 'Products', seoDesc: 'Discover the products designed and operated by MONARQ.',
    eyebrow: 'MONARQ Products', title: 'Ideas turned', accent: 'into products.',
    lead: 'We design, build and evolve technologies made to create real impact.',
    note: 'IDEAS, PRODUCTS', cta: 'Browse the catalogue', ctaTalk: 'Suggest an idea',
    filters: 'Filter products', discover: 'Discover',
    cats: { Tous: 'All', SaaS: 'SaaS', Technologie: 'Technology', Réservation: 'Booking', Collaboration: 'Collaboration' }
  }
})
useSeoMeta({ title: () => c.value.seoTitle, description: () => c.value.seoDesc })
const active = ref('Tous')
const categories = ['Tous', 'SaaS', 'Technologie', 'Réservation', 'Collaboration']
const filtered = computed(() => active.value === 'Tous' ? products : products.filter(p => p.category === active.value))
</script>

<template>
  <div>
    <PageHero :eyebrow="c.eyebrow" :title="c.title" :accent="c.accent" :description="c.lead" object="orb" :note="c.note"
      :ctas="[{ to: '#catalogue', label: c.cta }, { to: '/contact', label: c.ctaTalk, variant: 'ghost' }]" />
    <section id="catalogue" class="section section-light"><div class="container">
      <div class="filters" :aria-label="c.filters"><button v-for="category in categories" :key="category" :class="{ active: active === category }" @click="active = category">{{ c.cats[category as keyof typeof c.cats] }}</button></div>
      <div class="catalog-grid"><article v-for="(product, i) in filtered" :key="product.name" v-reveal="i"><div class="catalog-visual"><span>{{ product.name }}</span></div><div class="catalog-info"><span class="status">{{ statusLabel[locale][product.status] }}</span><h2>{{ product.name }}</h2><p>{{ productCopy[locale][product.slug]?.text }}</p><NuxtLink :to="`/produits/${product.slug}`" class="text-link">{{ c.discover }} {{ product.name }}</NuxtLink></div></article></div>
    </div></section>
  </div>
</template>
