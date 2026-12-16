<script setup lang="ts">
const route = useRoute()
const slug = computed(() => String(route.params.slug))
const pages: Record<string, { title: string, text: string, items: string[] }> = {
  products: { title: 'MONARQ Products', text: 'Nous imaginons nos propres produits pour répondre à des usages précis et créer de nouvelles opportunités.', items: ['SaaS', 'Plateformes', 'Logiciels métier', 'Technologies spécialisées'] },
  studio: { title: 'MONARQ Studio', text: 'Nous aidons les entreprises à transformer une vision en produit numérique utile et différenciant.', items: ['Discovery produit', 'MVP', 'UX/UI', 'Développement frontend', 'Développement backend', 'API', 'Architecture', 'Maintenance'] },
  systems: { title: 'MONARQ Systems', text: 'Nous modernisons les systèmes d’information et les transformons en leviers de performance.', items: ['Automatisation', 'Intelligence artificielle', 'Intégration', 'Gestion des données', 'Infrastructure', 'Sécurité applicative', 'Modernisation'] }
}
const found = pages[slug.value]
if (!found) throw createError({ statusCode: 404, statusMessage: 'Page introuvable', fatal: true })
const page = computed(() => pages[slug.value]!)
useSeoMeta({ title: page.value.title, description: page.value.text })
</script>
<template>
  <div>
    <section class="page-hero section-dark"><div class="container" v-reveal><p class="eyebrow">Expertise</p><h1 class="display">{{ page.title }}</h1><p class="lead">{{ page.text }}</p></div></section>
    <section class="section section-light"><div class="container"><div class="service-grid"><article v-for="(item,index) in page.items" :key="item" v-reveal><span>{{ String(index+1).padStart(2,'0') }}</span><h2>{{ item }}</h2></article></div><template v-if="slug === 'products'"><h2 class="section-title method">Du problème au produit exploité.</h2><ol class="steps"><li>Identifier un usage réel</li><li>Concevoir et valider</li><li>Construire et lancer</li><li>Exploiter et faire évoluer</li></ol><NuxtLink to="/produits" class="text-link">Voir le catalogue</NuxtLink></template><div class="page-cta" v-reveal><h2>Un besoin précis ?</h2><NuxtLink to="/demander-un-devis" class="button button-dark">Construire ensemble</NuxtLink></div></div></section>
  </div>
</template>
